/**
 * Puerto de entrada para la eliminacion de productos.
 *
 * Define la operacion que los adaptadores de entrada (controlador REST,
 * manejadores de eventos o pruebas) invocan para retirar un producto del
 * catalogo. El contrato trabaja sobre el identificador de dominio y no
 * expone detalles de transporte ni de la tecnologia de persistencia.
 *
 * Convenciones que el caso de uso debe cumplir y que el adaptador de
 * entrada traduce a respuestas del protocolo correspondiente:
 * - `ValidationError` cuando el identificador no es valido (HTTP 400).
 * - `ProductNotFoundError` cuando no existe el producto (HTTP 404).
 * - `PersistenceError` ante fallos de almacenamiento (HTTP 500).
 *
 * Una ejecucion exitosa no devuelve contenido: la ausencia del producto
 * tras la operacion es el resultado esperado por el llamador.
 */
export interface DeleteProductUseCase {
  /**
   * Elimina de forma definitiva el producto identificado por `id`.
   *
   * La implementacion debe validar el identificador antes de invocar el
   * puerto de salida y debe distinguir la ausencia del producto de un
   * fallo real de persistencia, sin filtrar errores del SDK al adaptador.
   */
  execute(id: string): Promise<void>;
}

export default DeleteProductUseCase;