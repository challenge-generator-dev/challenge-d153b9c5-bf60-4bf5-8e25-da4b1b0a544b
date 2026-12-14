import type { Server } from 'node:http';
import { loadEnvironment } from './infrastructure/config/environment';
import {
  createApplication,
  type ApplicationContext,
} from './main';

let activeServer: Server | undefined;
let activeContext: ApplicationContext | undefined;
let startingServer: Promise<Server> | undefined;
let shuttingDown = false;

const signalHandlers = new Map<NodeJS.Signals, () => void>();

export function getActiveApplication(): ApplicationContext | undefined {
  return activeContext;
}

export function startServer(port?: number): Promise<Server> {
  if (activeServer?.listening) {
    return Promise.resolve(activeServer);
  }

  if (startingServer) {
    return startingServer;
  }

  startingServer = listen(port).finally(() => {
    startingServer = undefined;
  });

  return startingServer;
}

async function listen(portOverride?: number): Promise<Server> {
  const environment = loadEnvironment();
  const context = createApplication(environment);
  const requestedPort = portOverride ?? environment.port;
  const server = context.app.listen(requestedPort);

  try {
    await waitForListening(server);
  } catch (error) {
    try {
      server.close(() => undefined);
    } catch {
      // El socket pudo no llegar a abrirse.
    }

    throw error;
  }

  activeServer = server;
  activeContext = context;

  server.on('error', (error: Error) => {
    console.error('[server] HTTP server error.', error);
  });

  server.on('close', () => {
    if (activeServer === server) {
      activeServer = undefined;
      activeContext = undefined;
      unregisterSignalHandlers();
    }
  });

  registerSignalHandlers();

  const address = server.address();
  const listeningPort =
    typeof address === 'object' && address !== null
      ? address.port
      : requestedPort;

  console.log(
    `[server] Product API listening on http://localhost:${listeningPort}`
  );

  return server;
}

function waitForListening(server: Server): Promise<void> {
  if (server.listening) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve, reject) => {
    const onListening = (): void => {
      server.off('error', onError);
      resolve();
    };

    const onError = (error: Error): void => {
      server.off('listening', onListening);
      reject(error);
    };

    server.once('listening', onListening);
    server.once('error', onError);
  });
}

function registerSignalHandlers(): void {
  if (signalHandlers.size > 0) {
    return;
  }

  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    const handler = (): void => handleSignal(signal);
    signalHandlers.set(signal, handler);
    process.once(signal, handler);
  }
}

function unregisterSignalHandlers(): void {
  for (const [signal, handler] of signalHandlers) {
    process.removeListener(signal, handler);
  }

  signalHandlers.clear();
}

function handleSignal(signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`[server] Received ${signal}. Shutting down gracefully.`);

  void stopServer()
    .then(() => {
      process.exitCode = 0;
    })
    .catch((error: unknown) => {
      console.error('[server] Graceful shutdown failed.', error);
      process.exitCode = 1;
    })
    .finally(() => {
      shuttingDown = false;
    });
}

export async function stopServer(server?: Server): Promise<void> {
  const target = server ?? activeServer;

  unregisterSignalHandlers();

  if (!target) {
    return;
  }

  try {
    if (target.listening) {
      await new Promise<void>((resolve, reject) => {
        let forceTimer: NodeJS.Timeout | undefined;
        let settled = false;

        const finish = (error?: Error): void => {
          if (settled) {
            return;
          }

          settled = true;

          if (forceTimer) {
            clearTimeout(forceTimer);
          }

          if (error) {
            reject(error);
            return;
          }

          resolve();
        };

        forceTimer = setTimeout(() => {
          target.closeAllConnections();
          finish();
        }, 10_000);
        forceTimer.unref();

        target.close((error) => finish(error));
        target.closeIdleConnections();
      });
    }
  } finally {
    if (target === activeServer) {
      activeServer = undefined;
      activeContext = undefined;
    }
  }
}

export default startServer;

if (require.main === module) {
  void startServer().catch((error: unknown) => {
    console.error('[server] Failed to start the HTTP server.', error);
    process.exitCode = 1;
  });
}