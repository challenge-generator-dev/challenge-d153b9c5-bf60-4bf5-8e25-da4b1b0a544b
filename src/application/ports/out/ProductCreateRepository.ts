import { Product } from '../../../domain/models/Product';

/**
 * Puerto de salida para persistir un producto nuevo.
 *
 * El caso de uso solo conoce esta abstracción; la infraestructura decide cómo
 * escribir (por ejemplo, un PutItem condicional en DynamoDB). Las
 * implementaciones pueden rechazar la operación cuando el producto está
 * duplicado o cuando la escritura falla, lanzando los errores de dominio
 * correspondientes para que el adaptador de entrada los traduzca a HTTP.
 */
export interface ProductCreateRepository {
  save(product: Product): Promise<void>;
}

export default ProductCreateRepository;