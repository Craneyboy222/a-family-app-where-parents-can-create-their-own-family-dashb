/**
 * Represents a generic option for dropdowns or selection lists.
 */
export interface Option<T> {
  label: string;
  value: T;
}

/**
 * Represents a notification structure.
 */
export interface Notification {
  id: string;
  message: string;
  timestamp: Date;
  read: boolean;
}