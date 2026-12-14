export interface UpdateProductInputShape {
  name?: string;
  price?: number;
}

/**
 * DTO de actualización parcial: solo nombre y precio son modificables.
 * Los campos ausentes se conservan tal cual están en el producto persistido.
 */
export class UpdateProductInput {
  name?: string;
  price?: number;

  constructor();
  constructor(input: UpdateProductInputShape);
  constructor(name?: string, price?: number);
  constructor(
    inputOrName?: UpdateProductInputShape | string,
    price?: number
  ) {
    if (typeof inputOrName === 'string') {
      this.name = inputOrName;
      if (price !== undefined) {
        this.price = price;
      }
      return;
    }

    if (inputOrName) {
      if (inputOrName.name !== undefined) {
        this.name = inputOrName.name;
      }
      if (inputOrName.price !== undefined) {
        this.price = inputOrName.price;
      }
    }
  }

  static from(input: UpdateProductInputShape): UpdateProductInput {
    return new UpdateProductInput(input);
  }

  /** Indica si la petición trae al menos un campo modificable. */
  hasChanges(): boolean {
    return this.name !== undefined || this.price !== undefined;
  }

  /** Devuelve solo los campos presentes, sin claves con valor undefined. */
  toChanges(): UpdateProductInputShape {
    const changes: UpdateProductInputShape = {};

    if (this.name !== undefined) {
      changes.name = this.name;
    }
    if (this.price !== undefined) {
      changes.price = this.price;
    }

    return changes;
  }
}

export function isUpdateProductInput(
  value: unknown
): value is UpdateProductInput {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (candidate.name !== undefined && typeof candidate.name !== 'string') {
    return false;
  }

  if (candidate.price !== undefined && typeof candidate.price !== 'number') {
    return false;
  }

  return true;
}

export default UpdateProductInput;