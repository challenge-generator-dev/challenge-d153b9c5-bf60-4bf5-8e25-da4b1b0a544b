import {
  DeleteCommand,
  DynamoDBDocumentClient,
} from '@aws-sdk/lib-dynamodb';

import { ProductDeleteRepository } from '../../../application/ports/out/ProductDeleteRepository';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';

/**
 * Adaptador de salida que elimina productos en DynamoDB. La condición
 * attribute_exists(id) evita borrados silenciosos de elementos inexistentes.
 */
export class DynamoProductDeleteRepository
  implements ProductDeleteRepository
{
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly normalizedNameIndexName: string = 'normalizedName-index'
  ) {}

  async delete(id: string): Promise<void> {
    try {
      await this.client.send(
        new DeleteCommand({
          TableName: this.tableName,
          Key: { id },
          ConditionExpression: 'attribute_exists(id)',
        })
      );
    } catch (error) {
      if (
        error instanceof ProductNotFoundError ||
        error instanceof PersistenceError
      ) {
        throw error;
      }

      if (isConditionalCheckFailed(error)) {
        throw ProductNotFoundError.forId(id);
      }

      throw PersistenceError.from(error, 'deleteProduct');
    }
  }

  async deleteById(id: string): Promise<void> {
    await this.delete(id);
  }

  async deleteProduct(id: string): Promise<void> {
    await this.delete(id);
  }

  async remove(id: string): Promise<void> {
    await this.delete(id);
  }
}

function readProperty(error: unknown, property: string): unknown {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  return (error as Record<string, unknown>)[property];
}

function isConditionalCheckFailed(error: unknown): boolean {
  const name = readProperty(error, 'name');
  const code = readProperty(error, 'code');
  const type = readProperty(error, '__type');
  const message = readProperty(error, 'message');

  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException' ||
    (typeof type === 'string' &&
      type.includes('ConditionalCheckFailedException')) ||
    (typeof message === 'string' &&
      (message.includes('ConditionalCheckFailedException') ||
        message.toLowerCase().includes('conditional request failed')))
  );
}

export default DynamoProductDeleteRepository;