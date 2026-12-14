export class ProductNotFoundError extends Error {
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly productId?: string;

  constructor(productId?: string, message?: string) {
    super(message ?? buildProductNotFoundMessage(productId));
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'ProductNotFoundError';

    const normalizedId = productId?.trim();
    this.productId = normalizedId ? normalizedId : undefined;

    Error.captureStackTrace?.(this, ProductNotFoundError);
  }

  static forId(productId: string): ProductNotFoundError {
    return new ProductNotFoundError(productId);
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}

function buildProductNotFoundMessage(productId?: string): string {
  const normalizedId = productId?.trim();

  if (!normalizedId) {
    return 'The requested product was not found.';
  }

  return `Product with id "${normalizedId}" was not found.`;
}

export default ProductNotFoundError;