import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

const DEFAULT_AWS_REGION = 'us-east-1';

export interface DynamoDbClientOptions {
  region?: string;
  endpoint?: string;
  awsRegion?: string;
  dynamoDbRegion?: string;
  dynamoDbEndpoint?: string;
  dynamoDBEndpoint?: string;
}

function nonBlank(value: string | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function resolveRegion(options: DynamoDbClientOptions): string {
  return (
    nonBlank(options.region) ??
    nonBlank(options.awsRegion) ??
    nonBlank(options.dynamoDbRegion) ??
    nonBlank(process.env.DYNAMODB_REGION) ??
    nonBlank(process.env.AWS_REGION) ??
    nonBlank(process.env.AWS_DEFAULT_REGION) ??
    DEFAULT_AWS_REGION
  );
}

function resolveEndpoint(options: DynamoDbClientOptions): string | undefined {
  return (
    nonBlank(options.endpoint) ??
    nonBlank(options.dynamoDbEndpoint) ??
    nonBlank(options.dynamoDBEndpoint) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT_URL) ??
    nonBlank(process.env.AWS_ENDPOINT_URL_DYNAMODB) ??
    nonBlank(process.env.AWS_ENDPOINT_URL)
  );
}

export function createDynamoDbClient(
  options?: DynamoDbClientOptions
): DynamoDBDocumentClient;
export function createDynamoDbClient(
  region?: string,
  endpoint?: string
): DynamoDBDocumentClient;
export function createDynamoDbClient(
  optionsOrRegion: DynamoDbClientOptions | string = {},
  explicitEndpoint?: string
): DynamoDBDocumentClient {
  const options: DynamoDbClientOptions =
    typeof optionsOrRegion === 'string'
      ? { region: optionsOrRegion, endpoint: explicitEndpoint }
      : optionsOrRegion;

  const clientConfig: DynamoDBClientConfig = {
    region: resolveRegion(options),
  };

  const endpoint = resolveEndpoint(options);
  if (endpoint !== undefined) {
    clientConfig.endpoint = endpoint;
  }

  const dynamoDbClient = new DynamoDBClient(clientConfig);

  return DynamoDBDocumentClient.from(dynamoDbClient, {
    marshallOptions: {
      convertClassInstanceToMap: false,
      convertEmptyValues: false,
      removeUndefinedValues: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export const createDynamoDBDocumentClient = createDynamoDbClient;
export const createDynamoDocumentClient = createDynamoDbClient;
export const buildDynamoDbClient = createDynamoDbClient;

export default createDynamoDbClient;