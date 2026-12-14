import { Request, Response } from 'express';

import { DeleteProductUseCase } from '../../../application/ports/in/DeleteProductUseCase';
import { PersistenceError } from '../../../domain/errors/PersistenceError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';

type DeleteOperation = (id: string) => Promise<void>;

interface DeleteUseCaseOperations {
  delete?: DeleteOperation;
  execute?: DeleteOperation;
  deleteById?: DeleteOperation;
  deleteProduct?: DeleteOperation;
  remove?: DeleteOperation;
}

export class ProductDeleteController {
  constructor(
    private readonly deleteProductUseCase: DeleteProductUseCase
  ) {}

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id: unknown = req.params?.id;

      if (typeof id !== 'string' || id.trim().length === 0) {
        throw ValidationError.invalidIdentifier(id);
      }

      await this.invokeDelete(id);
      res.status(204).send();
    } catch (error) {
      this.sendError(res, error);
    }
  }

  private async invokeDelete(id: string): Promise<void> {
    const useCase = this
      .deleteProductUseCase as unknown as DeleteUseCaseOperations;

    const candidates: Array<DeleteOperation | undefined> = [
      useCase.delete,
      useCase.execute,
      useCase.deleteById,
      useCase.deleteProduct,
      useCase.remove,
    ];

    const operation = candidates.find(
      (candidate): candidate is DeleteOperation =>
        typeof candidate === 'function'
    );

    if (!operation) {
      throw new PersistenceError(
        'The delete product use case is not available.',
        undefined,
        'deleteProduct'
      );
    }

    await operation.call(this.deleteProductUseCase, id);
  }

  private sendError(res: Response, error: unknown): void {
    if (error instanceof ValidationError) {
      res.status(400).json({ error: error.message });
      return;
    }

    if (error instanceof ProductNotFoundError) {
      res.status(404).json({ error: error.message });
      return;
    }

    if (error instanceof PersistenceError) {
      res.status(500).json({ error: 'Internal server error' });
      return;
    }

    res.status(500).json({ error: 'Internal server error' });
  }
}

export default ProductDeleteController;