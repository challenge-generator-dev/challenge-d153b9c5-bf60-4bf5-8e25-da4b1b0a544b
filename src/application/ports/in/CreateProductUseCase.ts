import { CreateProductInput } from '../../dto/CreateProductInput';
import { Product } from '../../../domain/models/Product';

/**
 * Puerto de entrada para crear productos.
 *
 * Define la operación que ofrece la capa de aplicación sin acoplarla a Express:
 * los adaptadores HTTP (u otro tipo de entrada) solo traducen su protocolo al
 * DTO de entrada e invocan `execute`. Devuelve el producto persistido y propaga
 * los errores de validación o de persistencia sin convertirlos en respuestas.
 */
export interface CreateProductUseCase {
  execute(input: CreateProductInput): Promise<Product>;
}

export default CreateProductUseCase;