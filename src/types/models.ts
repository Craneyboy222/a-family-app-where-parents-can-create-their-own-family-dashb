export interface User {
  userId: number;
  name: string;
  role: 'Parent' | 'Child' | 'Grandparent';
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