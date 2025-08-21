/**
 * Represents a user in the application.
 */
export interface User {
  userId: number;
  name: string;
  role: 'Parent' | 'Child' | 'Grandparent';
  email: string;
  passwordHash: string;
}

/**
 * Represents a family member which includes user details.
 */
export interface FamilyMember extends User {
  familyId: number;
}