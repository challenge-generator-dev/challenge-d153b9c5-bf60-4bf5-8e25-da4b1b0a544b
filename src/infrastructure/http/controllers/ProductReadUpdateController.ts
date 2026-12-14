// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Request, Response } from 'express';
import { Product } from '../../../domain/models/Product';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { UpdateProductInput } from '../../../application/dto/UpdateProductInput';
import { ReadUpdateProductUseCase } from '../../../application/ports/in/ReadUpdateProductUseCase';

const INTERNAL_ERROR_MESSAGE = 'Internal server error';

export class ProductReadUpdateController {
  constructor(
    private readonly readUpdateProductUseCase: ReadUpdateProductUseCase
  ) {}

  async getById(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async update(req: Request, res: Response): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  private sendError(res: Response, error: unknown): void {
    throw new Error('TODO(reto): sendError');
  }
}

export default ProductReadUpdateController;