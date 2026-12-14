import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { ProductCreator } from '../../application/use-cases/ProductCreator';
import { ProductDeleteService } from '../../application/use-cases/ProductDeleteService';
import { ProductReadUpdateService } from '../../application/use-cases/ProductReadUpdateService';
import { ProductCreateController } from '../http/controllers/ProductCreateController';
import { ProductDeleteController } from '../http/controllers/ProductDeleteController';
import { ProductReadUpdateController } from '../http/controllers/ProductReadUpdateController';
import { createProductRouter } from '../http/routes/productRoutes';
import { DynamoProductCreateRepository } from '../persistence/dynamodb/DynamoProductCreateRepository';
import { DynamoProductDeleteRepository } from '../persistence/dynamodb/DynamoProductDeleteRepository';
import { DynamoProductReadUpdateRepository } from '../persistence/dynamodb/DynamoProductReadUpdateRepository';
import { createDynamoDbClient } from './dynamoDbClient';
import { loadEnvironment } from './environment';

const DEFAULT_REGION = 'us-east-1';
const DEFAULT_TABLE_NAME = 'Products';
const DEFAULT_NORMALIZED_NAME_INDEX = 'normalizedName-index';

const REGION_KEYS = [
  'region',
  'awsRegion',
  'dynamoDbRegion',
  'dynamoDBRegion',
  'DYNAMODB_REGION',
  'AWS_REGION',
  'AWS_DEFAULT_REGION',
] as const;

const ENDPOINT_KEYS = [
  'endpoint',
  'dynamoDbEndpoint',
  'dynamoDBEndpoint',
  'dynamoDbEndpointUrl',
  'dynamoDBEndpointUrl',
  'DYNAMODB_ENDPOINT',
  'DYNAMODB_ENDPOINT_URL',
  'AWS_ENDPOINT_URL_DYNAMODB',
  'AWS_ENDPOINT_URL',
] as const;

const TABLE_KEYS = [
  'tableName',
  'productsTableName',
  'productTableName',
  'productsTable',
  'productTable',
  'dynamoDbTableName',
  'dynamoDBTableName',
  'dynamoDbTable',
  'PRODUCTS_TABLE_NAME',
  'PRODUCTS_TABLE',
  'DYNAMODB_TABLE_NAME',
  'DYNAMODB_TABLE',
  'TABLE_NAME',
] as const;

const INDEX_KEYS = [
  'normalizedNameIndexName',
  'normalizedNameIndex',
  'dynamoDbNormalizedNameIndexName',
  'dynamoDBNormalizedNameIndexName',
  'NORMALIZED_NAME_INDEX_NAME',
  'NORMALIZED_NAME_INDEX',
] as const;

type UnknownRecord = Record<string, unknown>;

export interface DependenciesOptions {
  environment?: unknown;
  dynamoDbClient?: DynamoDBDocumentClient;
  documentClient?: DynamoDBDocumentClient;
  region?: string;
  endpoint?: string;
  tableName?: string;
  normalizedNameIndexName?: string;
}

type DeleteRepositoryConstructor = new (
  client: DynamoDBDocumentClient,
  tableName: string,
  normalizedNameIndexName: string
) => DynamoProductDeleteRepository;

type DeleteServiceConstructor = new (
  repository: DynamoProductDeleteRepository
) => ProductDeleteService;

type DeleteControllerConstructor = new (
  useCase: ProductDeleteService
) => ProductDeleteController;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function nonBlank(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function readEnvironmentSafely(): UnknownRecord {
  try {
    const read = loadEnvironment as unknown as () => unknown;
    const loaded: unknown = read();
    return isRecord(loaded) ? loaded : {};
  } catch {
    return {};
  }
}

function collectEnvironmentSources(environment: UnknownRecord): UnknownRecord[] {
  const sources: UnknownRecord[] = [environment];

  for (const key of [
    'dynamoDb',
    'dynamodb',
    'dynamoDB',
    'dynamo',
    'aws',
    'database',
    'config',
  ]) {
    const nested = environment[key];
    if (isRecord(nested)) {
      sources.push(nested);
    }
  }

  return sources;
}

function pickString(
  sources: readonly UnknownRecord[],
  keys: readonly string[]
): string | undefined {
  for (const source of sources) {
    for (const key of keys) {
      const value = nonBlank(source[key]);
      if (value !== undefined) {
        return value;
      }
    }
  }

  return undefined;
}

function createDeleteRepository(
  client: DynamoDBDocumentClient,
  tableName: string,
  normalizedNameIndexName: string
): DynamoProductDeleteRepository {
  const RepositoryConstructor =
    DynamoProductDeleteRepository as unknown as DeleteRepositoryConstructor;

  return new RepositoryConstructor(
    client,
    tableName,
    normalizedNameIndexName
  );
}

function createDeleteService(
  repository: DynamoProductDeleteRepository
): ProductDeleteService {
  const ServiceConstructor =
    ProductDeleteService as unknown as DeleteServiceConstructor;

  return new ServiceConstructor(repository);
}

function createDeleteController(
  useCase: ProductDeleteService
): ProductDeleteController {
  const ControllerConstructor =
    ProductDeleteController as unknown as DeleteControllerConstructor;

  return new ControllerConstructor(useCase);
}

/**
 * Compone el grafo de dependencias de la aplicación. Cada pieza se construye
 * desde su propio módulo; este archivo solo conecta las capas por constructor.
 */
export function createDependencies(options: DependenciesOptions = {}) {
  const environment = isRecord(options.environment)
    ? options.environment
    : readEnvironmentSafely();
  const environmentSources = collectEnvironmentSources(environment);

  const region =
    nonBlank(options.region) ??
    pickString(environmentSources, REGION_KEYS) ??
    nonBlank(process.env.DYNAMODB_REGION) ??
    nonBlank(process.env.AWS_REGION) ??
    DEFAULT_REGION;

  const endpoint =
    nonBlank(options.endpoint) ??
    pickString(environmentSources, ENDPOINT_KEYS) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT_URL) ??
    nonBlank(process.env.AWS_ENDPOINT_URL_DYNAMODB);

  const tableName =
    nonBlank(options.tableName) ??
    pickString(environmentSources, TABLE_KEYS) ??
    nonBlank(process.env.PRODUCTS_TABLE_NAME) ??
    nonBlank(process.env.PRODUCTS_TABLE) ??
    nonBlank(process.env.DYNAMODB_TABLE_NAME) ??
    nonBlank(process.env.DYNAMODB_TABLE) ??
    DEFAULT_TABLE_NAME;

  const normalizedNameIndexName =
    nonBlank(options.normalizedNameIndexName) ??
    pickString(environmentSources, INDEX_KEYS) ??
    nonBlank(process.env.NORMALIZED_NAME_INDEX_NAME) ??
    nonBlank(process.env.NORMALIZED_NAME_INDEX) ??
    DEFAULT_NORMALIZED_NAME_INDEX;

  const dynamoDbClient =
    options.dynamoDbClient ??
    options.documentClient ??
    createDynamoDbClient({ region, endpoint });

  const productCreateRepository = new DynamoProductCreateRepository(
    dynamoDbClient,
    tableName,
    normalizedNameIndexName
  );
  const productReadUpdateRepository = new DynamoProductReadUpdateRepository(
    dynamoDbClient,
    tableName,
    normalizedNameIndexName
  );
  const productDeleteRepository = createDeleteRepository(
    dynamoDbClient,
    tableName,
    normalizedNameIndexName
  );

  const createProductUseCase = new ProductCreator(productCreateRepository);
  const readUpdateProductUseCase = new ProductReadUpdateService(
    productReadUpdateRepository
  );
  const deleteProductUseCase = createDeleteService(productDeleteRepository);

  const createProductController = new ProductCreateController(
    createProductUseCase
  );
  const readUpdateProductController = new ProductReadUpdateController(
    readUpdateProductUseCase
  );
  const deleteProductController = createDeleteController(deleteProductUseCase);

  const controllers = {
    createProductController,
    readUpdateProductController,
    deleteProductController,
  };

  const useCases = {
    createProductUseCase,
    readUpdateProductUseCase,
    deleteProductUseCase,
  };

  const repositories = {
    productCreateRepository,
    productReadUpdateRepository,
    productDeleteRepository,
  };

  const productRouter = createProductRouter(controllers);

  return {
    environment,
    dynamoDbClient,
    documentClient: dynamoDbClient,
    tableName,
    productsTableName: tableName,
    normalizedNameIndexName,
    productCreateRepository,
    productReadUpdateRepository,
    productDeleteRepository,
    repositories,
    createProductUseCase,
    readUpdateProductUseCase,
    deleteProductUseCase,
    useCases,
    createProductController,
    readUpdateProductController,
    deleteProductController,
    controllers,
    productRouter,
    productRoutes: productRouter,
    router: productRouter,
    routes: productRouter,
  };
}

export type ApplicationDependencies = ReturnType<typeof createDependencies>;

export const buildDependencies = createDependencies;
export const createApplicationDependencies = createDependencies;
export const createContainer = createDependencies;
export const getDependencies = createDependencies;
export const loadDependencies = createDependencies;

export default createDependencies;