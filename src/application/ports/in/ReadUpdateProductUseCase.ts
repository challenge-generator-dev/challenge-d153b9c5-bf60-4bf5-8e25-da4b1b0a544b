import { Product } from '../../../domain/models/Product';
import { UpdateProductInput } from '../../dto/UpdateProductInput';

/**
 * Puerto de entrada que expresa las operaciones de lectura y actualizacion
 * parcial de productos que la aplicacion ofrece a cualquier adaptador de
 * entrada (controlador HTTP, consumidor de eventos o pruebas).
 *
 * El contrato trabaja con el modelo de dominio `Product` y con el DTO de
 * actualizacion, de modo que el adaptador de entrada no conoce detalles de
 * persistencia ni del protocolo de transporte.
 *
 * Convenciones de error que el adaptador de entrada debe traducir:
 * - `ValidationError` cuando el identificador o los cambios son invalidos.
 * - `ProductNotFoundError` cuando no existe un producto con el id indicado.
 * - `PersistenceError` cuando el almacenamiento no puede completar la operacion.
 */
export interface ReadUpdateProductUseCase {
  /**
   * Recupera un producto por su identificador.
   * Debe fallar con `ProductNotFoundError` si el producto no existe,
   * en lugar de devolver un valor nulo al adaptador de entrada.
   */
  getById(id: string): Promise<Product>;

  /**
   * Aplica una actualizacion parcial sobre nombre y/o precio conservando
   * el resto de los atributos del producto (id, stock, categoria y fechas
   * de creacion). Exige al menos un campo modificable y valida las
   * invariantes de dominio antes de invocar el puerto de escritura.
   *
   * Devuelve el producto resultante ya persistido, con `updatedAt`
   * actualizado. No expone al llamador si el almacenamiento guarda un
   * snapshot completo o solo los campos modificados.
   */
  update(id: string, changes: UpdateProductInput): Promise<Product>;
}

export default ReadUpdateProductUseCase;