/**
 * Puerto de salida para la operación de borrado de productos.
 *
 * La capa de aplicación depende únicamente de este contrato y desconoce si la
 * persistencia se resuelve con DynamoDB u otra tecnología. El adaptador debe
 * confirmar el borrado cuando el producto existe y traducir la ausencia del
 * registro a ProductNotFoundError, sin filtrar errores propios del SDK.
 */
export interface ProductDeleteRepository {
  /**
   * Elimina el producto asociado al identificador recibido.
   *
   * @param id identificador no vacío del producto que se desea eliminar.
   * @returns una promesa que se resuelve sin valor cuando el borrado se confirma.
   * @throws ProductNotFoundError cuando el producto no existe o ya fue eliminado.
   * @throws PersistenceError cuando la operación de almacenamiento falla.
   */
  deleteById(id: string): Promise<void>;
}

/**
 * Firma de la operación de borrado, útil para componer adaptadores o dobles de
 * prueba sin acoplarlos a una implementación concreta del puerto.
 */
export type ProductDeleteOperation =
  ProductDeleteRepository['deleteById'];

/**
 * Permite validar en tiempo de ejecución que un colaborador recibido por
 * inyección implementa la operación requerida por el caso de uso.
 */
export function isProductDeleteRepository(
  value: unknown
): value is ProductDeleteRepository {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { deleteById?: unknown };

  return typeof candidate.deleteById === 'function';
}