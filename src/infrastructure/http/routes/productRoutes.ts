import {
  Router,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import { ProductCreateController } from '../controllers/ProductCreateController';
import { ProductDeleteController } from '../controllers/ProductDeleteController';
import { ProductReadUpdateController } from '../controllers/ProductReadUpdateController';

export const PRODUCT_COLLECTION_PATH = '/products';
export const PRODUCT_ITEM_PATH = '/products/:id';

const CREATE_METHODS = [
  'create',
  'createProduct',
  'store',
  'handle',
] as const;

const READ_METHODS = [
  'getById',
  'getProductById',
  'findById',
  'show',
  'get',
] as const;

const UPDATE_METHODS = [
  'update',
  'updateProduct',
  'edit',
] as const;

const DELETE_METHODS = [
  'delete',
  'deleteProduct',
  'deleteById',
  'remove',
  'destroy',
] as const;

type UnknownRecord = Record<string, unknown>;

type ControllerHandler = (
  request: Request,
  response: Response,
  next: NextFunction
) => unknown;

export interface ProductControllerSet {
  productCreateController?: ProductCreateController;
  productReadUpdateController?: ProductReadUpdateController;
  productDeleteController?: ProductDeleteController;
  createProductController?: ProductCreateController;
  readUpdateProductController?: ProductReadUpdateController;
  deleteProductController?: ProductDeleteController;
}

export interface ProductRouteDependencies extends ProductControllerSet {
  controllers?: ProductControllerSet;
  productControllers?: ProductControllerSet;
}

export type ProductRouterInput =
  | ProductRouteDependencies
  | ProductCreateController;

function isRecord(value: unknown): value is UnknownRecord {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null
  );
}

function isDependencyContainer(
  value: unknown
): value is ProductRouteDependencies {
  if (!isRecord(value)) {
    return false;
  }

  return (
    'productCreateController' in value ||
    'createProductController' in value ||
    'productReadUpdateController' in value ||
    'readUpdateProductController' in value ||
    'productDeleteController' in value ||
    'deleteProductController' in value ||
    'controllers' in value ||
    'productControllers' in value
  );
}

function asControllerSet(value: unknown): ProductControllerSet {
  return isRecord(value) ? (value as ProductControllerSet) : {};
}

function resolveControllers(
  input?: ProductRouterInput,
  readUpdateController?: ProductReadUpdateController,
  deleteController?: ProductDeleteController
): ProductControllerSet {
  if (!isDependencyContainer(input)) {
    return {
      productCreateController: input as ProductCreateController | undefined,
      productReadUpdateController: readUpdateController,
      productDeleteController: deleteController,
    };
  }

  const nestedControllers = {
    ...asControllerSet(input.controllers),
    ...asControllerSet(input.productControllers),
  };

  return {
    productCreateController:
      input.productCreateController ??
      input.createProductController ??
      nestedControllers.productCreateController ??
      nestedControllers.createProductController,
    productReadUpdateController:
      input.productReadUpdateController ??
      input.readUpdateProductController ??
      nestedControllers.productReadUpdateController ??
      nestedControllers.readUpdateProductController,
    productDeleteController:
      input.productDeleteController ??
      input.deleteProductController ??
      nestedControllers.productDeleteController ??
      nestedControllers.deleteProductController,
  };
}

function resolveHandler(
  controller: unknown,
  methodNames: readonly string[]
): ControllerHandler {
  if (!isRecord(controller)) {
    throw new TypeError('The product controller is not configured.');
  }

  for (const methodName of methodNames) {
    const candidate = controller[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(controller) as ControllerHandler;
    }
  }

  throw new TypeError(
    `The product controller does not expose any of: ${methodNames.join(', ')}.`
  );
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.then === 'function';
}

function createControllerHandler(
  controller: unknown,
  methodNames: readonly string[]
): RequestHandler {
  return (request, response, next): void => {
    try {
      const handler = resolveHandler(controller, methodNames);
      const result = handler(request, response, next);

      if (isPromiseLike(result)) {
        void Promise.resolve(result).catch(next);
      }
    } catch (error) {
      next(error);
    }
  };
}

function normalizeMountPoint(): RequestHandler {
  return (request, _response, next): void => {
    const baseUrl = request.baseUrl ?? '';

    if (
      baseUrl === PRODUCT_COLLECTION_PATH ||
      baseUrl.endsWith(PRODUCT_COLLECTION_PATH)
    ) {
      const currentPath = request.url.length > 0 ? request.url : '/';
      request.url = `${PRODUCT_COLLECTION_PATH}${currentPath}`;
    }

    next();
  };
}

export function createProductRouter(
  input?: ProductRouterInput,
  readUpdateController?: ProductReadUpdateController,
  deleteController?: ProductDeleteController
): Router {
  const controllers = resolveControllers(
    input,
    readUpdateController,
    deleteController
  );
  const router = Router();

  router.use(normalizeMountPoint());

  router.post(
    PRODUCT_COLLECTION_PATH,
    createControllerHandler(
      controllers.productCreateController,
      CREATE_METHODS
    )
  );

  router.get(
    PRODUCT_ITEM_PATH,
    createControllerHandler(
      controllers.productReadUpdateController,
      READ_METHODS
    )
  );

  router.put(
    PRODUCT_ITEM_PATH,
    createControllerHandler(
      controllers.productReadUpdateController,
      UPDATE_METHODS
    )
  );

  router.delete(
    PRODUCT_ITEM_PATH,
    createControllerHandler(
      controllers.productDeleteController,
      DELETE_METHODS
    )
  );

  return router;
}

export const createProductRoutes = createProductRouter;
export const buildProductRouter = createProductRouter;
export const buildProductRoutes = createProductRouter;
export const configureProductRoutes = createProductRouter;

export default createProductRouter;