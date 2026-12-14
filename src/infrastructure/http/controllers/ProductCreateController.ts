// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Request, Response } from 'express';

import {
  CreateProductInput,
  isCreateProductInput,
} from '../../../application/dto/CreateProductInput';
import { CreateProductUseCase } from '../../../application/ports/in/CreateProductUseCase';
import { DuplicateProductNameError } from '../../../domain/errors/DuplicateProductNameError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { Product } from '../../../domain/models/Product';

export class ProductCreateController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase
  ) {}

  create = async (req: Request, res: Response): Promise<void> => {
    throw new Error('TODO(reto): create');
  };
}

export default ProductCreateController;