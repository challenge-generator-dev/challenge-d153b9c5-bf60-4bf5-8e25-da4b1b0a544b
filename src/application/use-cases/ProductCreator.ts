// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';

import { CreateProductInput } from '../dto/CreateProductInput';
import { CreateProductUseCase } from '../ports/in/CreateProductUseCase';
import { ProductCreateRepository } from '../ports/out/ProductCreateRepository';
import { ValidationError } from '../../domain/errors/ValidationError';
import { Product } from '../../domain/models/Product';

const WHITESPACE_PATTERN = /\s+/g;

function normalizeProductName(name: string): string {
  return name.trim().replace(WHITESPACE_PATTERN, ' ');
}

export class ProductCreator implements CreateProductUseCase {
  constructor(
    private readonly productCreateRepository: ProductCreateRepository
  ) {}

  async execute(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }
}

export default ProductCreator;