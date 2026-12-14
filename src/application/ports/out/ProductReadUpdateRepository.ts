import { Product } from '../../../domain/models/Product';
import { UpdateProductInput } from '../../dto/UpdateProductInput';

/**
 * Puerto de salida requerido por el caso de uso de lectura y actualizacion.
 *
 * La aplicacion depende unicamente de esta abstraccion: el adaptador
 * concreto (por ejemplo DynamoDB) se inyecta por constructor y es el
 * responsable de resolver la tabla, los indices y las condiciones de
 * escritura de su tecnologia.
 *
 * Ambas operaciones distinguen la ausencia del producto devolviendo
 * `null`, lo que permite al caso de uso traducir ese resultado a
 * `ProductNotFoundError` sin acoplarse al SDK. Los fallos de
 * almacenamiento que no sean ausencia deben propagarse como
 * `PersistenceError` y nunca como valores nulos.
 */
export interface ProductReadUpdateRepository {
  /**
   * Busca el producto por clave primaria.
   * Devuelve la entidad de dominio reconstruida o `null` si no existe.
   */
  findById(id: string): Promise<Product | null>;

  /**
   * Persiste los cambios permitidos (nombre y/o precio) de forma
   * condicional a que el producto siga existiendo y devuelve el estado
   * resultante, o `null` si el producto ya no esta disponible.
   *
   * El adaptador debe preservar los atributos inmutables del producto y
   * rechazar la operacion cuando la condicion de existencia no se cumple.
   */
  update(id: string, changes: UpdateProductInput): Promise<Product | null>;
}

export default ProductReadUpdateRepository;