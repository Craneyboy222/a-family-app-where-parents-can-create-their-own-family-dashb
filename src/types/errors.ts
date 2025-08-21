/**
 * Represents a generic application error.
 */
export class AppError extends Error {
  public readonly code: number;

  constructor(message: string, code: number) {
    super(message);
    this.code = code;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Represents a validation error with specific fields.
 */
export class ValidationError extends AppError {
  public readonly fields: string[];

  constructor(message: string, fields: string[]) {
    super(message, 400);
    this.fields = fields;
  }
}