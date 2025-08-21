/**
 * Validation result for form inputs.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Function signature for validation functions.
 */
export type Validator<T> = (value: T) => ValidationResult;