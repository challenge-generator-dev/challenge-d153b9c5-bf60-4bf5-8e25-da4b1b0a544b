// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DynamoDBDocumentClient,
  GetCommand,
  QueryCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { Product } from '../../../domain/models/Product';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { ProductReadUpdateRepository } from '../../../application/ports/out/ProductReadUpdateRepository';
import { DynamoProductItem } from './DynamoProductItem';

const WHITESPACE_PATTERN = /\s+/g;
const DIACRITICS_PATTERN = /[\u0300-\u036f]/g;

export interface ProductReadUpdateChanges {
  name?: string;
  price?: number;
}

export class DynamoProductReadUpdateRepository
  implements ProductReadUpdateRepository
{
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly normalizedNameIndexName: string = 'normalizedName-index'
  ) {}

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(
    id: string,
    changes: ProductReadUpdateChanges
  ): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  private async ensureNameIsAvailable(
    id: string,
    name: string
  ): Promise<void> {
    throw new Error('TODO(reto): ensureNameIsAvailable');
  }
}

function normalizeProductName(name: string): string {
  return name
    .trim()
    .replace(WHITESPACE_PATTERN, ' ')
    .normalize('NFD')
    .replace(DIACRITICS_PATTERN, '')
    .toUpperCase();
}

function mapItemToProduct(item: DynamoProductItem): Product {
  const record = item as unknown as Record<string, unknown>;

  return new Product({
    id: readString(record, 'id'),
    name: readString(record, 'name'),
    price: readNumber(record, 'price'),
    stock: readNumber(record, 'stock'),
    category: readString(record, 'category'),
    createdAt: readString(record, 'createdAt'),
    updatedAt: readString(record, 'updatedAt'),
  });
}

function readString(record: Record<string, unknown>, attribute: string): string {
  const value = record[attribute];

  if (typeof value !== 'string') {
    throw new TypeError(`DynamoDB attribute "${attribute}" must be a string.`);
  }

  return value;
}

function readNumber(record: Record<string, unknown>, attribute: string): number {
  const value = record[attribute];

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`DynamoDB attribute "${attribute}" must be a number.`);
  }

  return value;
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as {
    name?: unknown;
    code?: unknown;
    __type?: unknown;
  };

  return (
    candidate.name === 'ConditionalCheckFailedException' ||
    candidate.code === 'ConditionalCheckFailedException' ||
    (typeof candidate.__type === 'string' &&
      candidate.__type.includes('ConditionalCheckFailedException'))
  );
}

function isKnownError(error: unknown): boolean {
  return (
    error instanceof ProductNotFoundError ||
    error instanceof DuplicateProductNameError ||
    error instanceof PersistenceError ||
    error instanceof ValidationError
  );
}

export default DynamoProductReadUpdateRepository;