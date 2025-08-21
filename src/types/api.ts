/**
 * General API response structure.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: ApiError;
}

/**
 * Error structure for API responses.
 */
export interface ApiError {
  message: string;
  code: number;
}