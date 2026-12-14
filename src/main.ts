import type { Server } from 'node:http';
import type { Express } from 'express';
import { createApp } from './app';
import { createDependencies as createProductDependencies, type ApplicationDependencies } from './infrastructure/config/dependencies';
import {
  loadEnvironment,
  type Environment,
} from './infrastructure/config/environment';

export interface ApplicationContext {
  readonly app: Express;
  readonly environment: Environment;
  readonly dependencies: ApplicationDependencies;
}

export function createApplication(
  environment: Environment = loadEnvironment()
): ApplicationContext {
  const dependencies = createProductDependencies({
    environment,
    region: environment.awsRegion,
    endpoint: environment.dynamoDbEndpoint,
    tableName: environment.dynamoDbTableName,
    normalizedNameIndexName: environment.dynamoDbNameIndex,
  });

  const app = createApp(dependencies);

  return {
    app,
    environment,
    dependencies,
  };
}

export async function bootstrap(port?: number): Promise<Server> {
  const { startServer } = await import('./server');
  return startServer(port);
}

export default createApplication;

if (require.main === module) {
  void bootstrap().catch((error: unknown) => {
    console.error('[main] Failed to start the HTTP server.', error);
    process.exitCode = 1;
  });
}