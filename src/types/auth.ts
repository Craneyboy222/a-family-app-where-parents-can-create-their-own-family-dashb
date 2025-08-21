/**
 * Payload for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Payload for user registration.
 */
export interface RegisterPayload {
  name: string;
  role: 'Parent' | 'Child' | 'Grandparent';
  email: string;
  password: string;
}

/**
 * Response after successful authentication.
 */
export interface AuthResponse {
  token: string;
  user: User;
}