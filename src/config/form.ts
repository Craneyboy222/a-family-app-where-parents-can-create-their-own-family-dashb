/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
    passwordMinLength: 8,
    passwordMaxLength: 64
  },
  errorMessages: {
    required: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    passwordLength: 'Password must be between 8 and 64 characters'
  }
};