export class PersistenceError extends Error {
  readonly code = 'PERSISTENCE_ERROR';
  readonly operation?: string;

  constructor(message?: string, cause?: unknown, operation?: string);
  constructor(cause: unknown);
  constructor(
    messageOrCause?: unknown,
    cause?: unknown,
    operation?: string
  ) {
    super(
      typeof messageOrCause === 'string'
        ? messageOrCause
        : 'The persistence operation could not be completed.',
      {
        cause:
          typeof messageOrCause === 'string' ? cause : messageOrCause,
      }
    );
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = 'PersistenceError';
    this.operation = operation;

    Error.captureStackTrace?.(this, PersistenceError);
  }

  static from(error: unknown, operation?: string): PersistenceError {
    const suffix = operation ? ` while trying to ${operation}` : '';
    return new PersistenceError(
      `The persistence operation could not be completed${suffix}.`,
      error,
      operation
    );
  }

  toJSON(): Record<string, unknown> {
    return {
      code: this.code,
      message: this.message,
      operation: this.operation,
    };
  }
}

export default PersistenceError;