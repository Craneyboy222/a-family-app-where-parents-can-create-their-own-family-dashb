/* TypeScript types */
export enum UserRole {
  Parent = 'Parent',
  Child = 'Child',
  Grandparent = 'Grandparent'
}

export interface User {
  userId: number;
  name: string;
  role: UserRole;
  email: string;
  passwordHash: string;
}

export interface Family {
  familyId: number;
  familyName: string;
}

export interface Chore {
  choreId: number;
  familyId: number;
  description: string;
  assignedTo: number;
  dueDate: Date;
  status: 'Pending' | 'Completed';
}

// Additional interfaces and types can be added as per application requirements