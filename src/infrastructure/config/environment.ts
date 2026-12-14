import dotenv from 'dotenv';

export interface Environment {
  readonly port: number;
  readonly awsRegion: string;
  readonly dynamoDbEndpoint?: string;
  readonly dynamoDbTableName: string;
  readonly dynamoDbNameIndex: string;
}

const DEFAULTS = {
  port: 3000,
  awsRegion: 'us-east-1',
  dynamoDbEndpoint: 'http://localhost:8000',
  dynamoDbTableName: 'Products',
  dynamoDbNameIndex: 'normalizedName-index',
} as const;

function readText(value: string | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

function readPort(value: string | undefined): number {
  const candidate = readText(value);

  if (!candidate) {
    return DEFAULTS.port;
  }

  const port = Number(candidate);

  if (!Number.isInteger(port) || port <= 0 || port > 65_535) {
    return DEFAULTS.port;
  }

  return port;
}

function readEndpoint(value: string | undefined): string {
  const candidate = readText(value) ?? DEFAULTS.dynamoDbEndpoint;

  try {
    const endpoint = new URL(candidate);

    if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
      return DEFAULTS.dynamoDbEndpoint;
    }

    return candidate;
  } catch {
    return DEFAULTS.dynamoDbEndpoint;
  }
}

function readWithDefault(
  value: string | undefined,
  fallback: string
): string {
  return readText(value) ?? fallback;
}

export function loadEnvironment(
  source: NodeJS.ProcessEnv = process.env
): Environment {
  dotenv.config();

  return {
    port: readPort(source.PORT),
    awsRegion: readWithDefault(source.AWS_REGION, DEFAULTS.awsRegion),
    dynamoDbEndpoint: readEndpoint(source.DYNAMODB_ENDPOINT),
    dynamoDbTableName: readWithDefault(
      source.DYNAMODB_TABLE_NAME,
      DEFAULTS.dynamoDbTableName
    ),
    dynamoDbNameIndex: readWithDefault(
      source.DYNAMODB_NAME_INDEX,
      DEFAULTS.dynamoDbNameIndex
    ),
  };
}

export function getEnvironment(): Environment {
  return environment;
}

export const environment: Environment = loadEnvironment();
export const env: Environment = environment;
export const config: Environment = environment;

export default environment;