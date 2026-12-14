const DIACRITICS_PATTERN = /[\u0300-\u036f]/g;
const WHITESPACE_PATTERN = /\s+/g;

export function normalizeProductName(name: string): string {
  return name
    .trim()
    .replace(WHITESPACE_PATTERN, ' ')
    .normalize('NFD')
    .replace(DIACRITICS_PATTERN, '')
    .toUpperCase();
}

export class DuplicateProductNameError extends Error {
  readonly code = 'DUPLICATE_PRODUCT_NAME';
  readonly productName?: string;
  readonly normalizedName?: string;

  constructor(productName?: string, message?: string) {
    super(message ?? buildDuplicateProductNameMessage(productName));
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'DuplicateProductNameError';

    const trimmedName = productName?.trim();
    this.productName = trimmedName ? trimmedName : undefined;
    this.normalizedName = trimmedName
      ? normalizeProductName(trimmedName)
      : undefined;

    Error.captureStackTrace?.(this, DuplicateProductNameError);
  }

  static fromName(productName: string): DuplicateProductNameError {
    return new DuplicateProductNameError(productName);
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      productName: this.productName,
      normalizedName: this.normalizedName,
    };
  }
}

function buildDuplicateProductNameMessage(productName?: string): string {
  const trimmedName = productName?.trim();

  if (!trimmedName) {
    return 'A product with the same normalized name already exists.';
  }

  return `A product named "${trimmedName}" already exists.`;
}

export default DuplicateProductNameError;