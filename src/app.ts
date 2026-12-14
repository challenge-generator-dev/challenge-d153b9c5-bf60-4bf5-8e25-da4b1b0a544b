import express, {
  type Express,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import {
  createProductRouter,
  type ProductRouterInput,
} from './infrastructure/http/routes/productRoutes';

export interface HealthResponse {
  status: 'ok';
}

interface HttpErrorMetadata {
  status?: unknown;
  statusCode?: unknown;
  type?: unknown;
}

function isRouter(value: unknown): value is RequestHandler {
  if (typeof value !== 'function') {
    return false;
  }

  const candidate = value as { use?: unknown; handle?: unknown };

  return (
    typeof candidate.use === 'function' &&
    typeof candidate.handle === 'function'
  );
}

function findEmbeddedRouter(value: unknown): RequestHandler | undefined {
  if (typeof value !== 'object' || value === null) {
    return undefined;
  }

  const record = value as Record<string, unknown>;

  for (const key of ['productRouter', 'router'] as const) {
    const candidate = record[key];

    if (isRouter(candidate)) {
      return candidate;
    }
  }

  return undefined;
}

function resolveProductRouter(dependencies: unknown): RequestHandler {
  if (isRouter(dependencies)) {
    return dependencies;
  }

  try {
    return createProductRouter(dependencies as ProductRouterInput);
  } catch (error) {
    const embeddedRouter = findEmbeddedRouter(dependencies);

    if (embeddedRouter) {
      return embeddedRouter;
    }

    throw error;
  }
}

function readStatusCode(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const metadata = error as HttpErrorMetadata;
  const candidate = metadata.status ?? metadata.statusCode;

  if (
    typeof candidate !== 'number' ||
    !Number.isInteger(candidate) ||
    candidate < 400 ||
    candidate > 599
  ) {
    return undefined;
  }

  return candidate;
}

function isMalformedJson(error: unknown): boolean {
  if (error instanceof SyntaxError) {
    return true;
  }

  if (typeof error !== 'object' || error === null) {
    return false;
  }

  return (error as HttpErrorMetadata).type === 'entity.parse.failed';
}

function notFound(request: Request, response: Response): void {
  response.status(404).json({
    error: 'Not Found',
    message: `No route matches ${request.method} ${request.originalUrl}.`,
  });
}

function handleError(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  const statusCode = readStatusCode(error);

  if (statusCode === 400) {
    response.status(400).json({
      error: 'Bad Request',
      message: isMalformedJson(error)
        ? 'The request body contains malformed JSON.'
        : 'The request body could not be processed.',
    });
    return;
  }

  if (statusCode === 413) {
    response.status(413).json({
      error: 'Payload Too Large',
      message: 'The request body exceeds the allowed size.',
    });
    return;
  }

  if (statusCode !== undefined && statusCode < 500) {
    response.status(statusCode).json({
      error: 'Request Error',
      message: 'The request could not be completed.',
    });
    return;
  }

  console.error('[app] Unhandled request error.', error);
  response.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred.',
  });
}

export function createApp(dependencies?: unknown): Express {
  const app = express();

  app.disable('x-powered-by');

  // El health check se registra antes del parser y de los adaptadores de DynamoDB.
  app.get('/health', (_request: Request, response: Response) => {
    const body: HealthResponse = { status: 'ok' };
    response.status(200).json(body);
  });

  app.use(express.json({ limit: '1mb' }));

  if (dependencies !== undefined && dependencies !== null) {
    app.use(resolveProductRouter(dependencies));
  }

  app.use(notFound);
  app.use(handleError);

  return app;
}

export default createApp;