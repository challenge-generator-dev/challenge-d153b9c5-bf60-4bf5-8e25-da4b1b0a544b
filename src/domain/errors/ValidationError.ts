export interface ValidationErrorOptions {
  field?: string;
  details?: Record<string, unknown>;
}

export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly field?: string;
  readonly details?: Readonly<Record<string, unknown>>;

  constructor(
    message: string,
    field?: string,
    details?: Record<string, unknown>
  );
  constructor(message: string, options?: ValidationErrorOptions);
  constructor(
    message: string,
    fieldOrOptions?: string | ValidationErrorOptions,
    details?: Record<string, unknown>
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'ValidationError';

    if (typeof fieldOrOptions === 'string') {
      this.field = fieldOrOptions;
      this.details = details ? { ...details } : undefined;
    } else {
      this.field = fieldOrOptions?.field;
      this.details = fieldOrOptions?.details
        ? { ...fieldOrOptions.details }
        : undefined;
    }

    Error.captureStackTrace?.(this, ValidationError);
  }

  static forField(
    field: string,
    message: string,
    details?: Record<string, unknown>
  ): ValidationError {
    return new ValidationError(message, { field, details });
  }

  static invalidIdentifier(value: unknown): ValidationError {
    return ValidationError.forField(
      'id',
      `Invalid product identifier: ${formatUnknown(value)}.`
    );
  }

  static invalidName(value: unknown): ValidationError {
    return ValidationError.forField(
      'name',
      `Product name must be a non-empty string; received ${formatUnknown(value)}.`
    );
  }

  static invalidPrice(value: unknown): ValidationError {
    return ValidationError.forField(
      'price',
      `Product price must be a finite number greater than zero; received ${formatUnknown(value)}.`
    );
  }

  static invalidStock(value: unknown): ValidationError {
    return ValidationError.forField(
      'stock',
      `Product stock must be an integer greater than or equal to zero; received ${formatUnknown(value)}.`
    );
  }

  static invalidCategory(value: unknown): ValidationError {
    return ValidationError.forField(
      'category',
      `Product category must be a non-empty string; received ${formatUnknown(value)}.`
    );
  }

  static emptyUpdate(): ValidationError {
    return new ValidationError(
      'At least one updatable product field must be provided.',
      'product'
    );
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      field: this.field,
      details: this.details,
    };
  }
}

function formatUnknown(value: unknown): string {
  if (typeof value === 'string') {
    return `"${value}"`;
  }

  if (
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint'
  ) {
    return String(value);
  }

  if (value === null) {
    return 'null';
  }

  if (value === undefined) {
    return 'undefined';
  }

  try {
    return JSON.stringify(value) ?? 'unknown';
  } catch {
    return 'unserializable value';
  }
}

export default ValidationError;