import type { DeleteProductUseCase } from '../ports/in/DeleteProductUseCase';
import type { ProductDeleteRepository } from '../ports/out/ProductDeleteRepository';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { PersistenceError } from '../../domain/errors/PersistenceError';
import { ValidationError } from '../../domain/errors/ValidationError';

/**
 * Forma estructural tolerante del puerto de salida. El adaptador concreto puede
 * nombrar su operación de borrado de distintas maneras; el caso de uso solo
 * necesita invocarla una vez.
 */
interface ProductDeletePort {
  deleteById?: (id: string) => Promise<unknown>;
  delete?: (id: string) => Promise<unknown>;
  removeById?: (id: string) => Promise<unknown>;
  remove?: (id: string) => Promise<unknown>;
  deleteProduct?: (id: string) => Promise<unknown>;
}

export type ProductDeleteUseCasePort = DeleteProductUseCase;

/**
 * Caso de uso de eliminación de productos. Solo orquesta la validación del
 * identificador y delega la escritura en el puerto de salida inyectado.
 */
export class ProductDeleteService {
  constructor(
    private readonly productDeleteRepository: ProductDeleteRepository
  ) {}

  async delete(id: string): Promise<void> {
    const productId = this.assertValidIdentifier(id);
    await this.invokeDeletion(productId);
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

  private assertValidIdentifier(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw ValidationError.invalidIdentifier(id);
    }

    return id.trim();
  }

  private async invokeDeletion(id: string): Promise<void> {
    const repository = this
      .productDeleteRepository as unknown as ProductDeletePort;
    const operation =
      repository.deleteById ??
      repository.delete ??
      repository.deleteProduct ??
      repository.removeById ??
      repository.remove;

    if (typeof operation !== 'function') {
      throw new PersistenceError(
        `The product delete repository does not expose a delete operation for "${id}".`,
        undefined,
        'deleteProduct'
      );
    }

    const result = await operation.call(this.productDeleteRepository, id);

    // Un repositorio que informa "no existía" no debe producir un 204 falso.
    if (result === false) {
      throw ProductNotFoundError.forId(id);
    }
  }
}

export default ProductDeleteService;