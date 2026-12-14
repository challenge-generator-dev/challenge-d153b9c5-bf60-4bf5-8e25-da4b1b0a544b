// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../domain/models/Product';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { UpdateProductInput } from '../dto/UpdateProductInput';
import { ReadUpdateProductUseCase } from '../ports/in/ReadUpdateProductUseCase';
import { ProductReadUpdateRepository } from '../ports/out/ProductReadUpdateRepository';

const WHITESPACE_PATTERN = /\s+/g;

interface SanitizedProductUpdate {
  name?: string;
  price?: number;
}

export class ProductReadUpdateService implements ReadUpdateProductUseCase {
  constructor(
    private readonly productReadUpdateRepository: ProductReadUpdateRepository
  ) {}

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, changes: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  private assertValidIdentifier(id: string): void {
    throw new Error('TODO(reto): assertValidIdentifier');
  }

  private sanitize(changes: UpdateProductInput): SanitizedProductUpdate {
    throw new Error('TODO(reto): sanitize');
  }
}

export default ProductReadUpdateService;