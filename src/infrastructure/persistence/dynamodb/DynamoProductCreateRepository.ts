// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';

import { ProductCreateRepository } from '../../../application/ports/out/ProductCreateRepository';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { Product } from '../../../domain/models/Product';
import type { DynamoProductItem } from './DynamoProductItem';

const WHITESPACE_PATTERN = /\s+/g;
const DIACRITICS_PATTERN = /[\u0300-\u036f]/g;

function normalizeProductNameKey(name: string): string {
  return name
    .trim()
    .replace(WHITESPACE_PATTERN, ' ')
    .normalize('NFD')
    .replace(DIACRITICS_PATTERN, '')
    .toUpperCase();
}

export class DynamoProductCreateRepository
  implements ProductCreateRepository
{
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly normalizedNameIndexName: string = 'normalizedName-index'
  ) {}

  async save(product: Product): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}

export default DynamoProductCreateRepository;