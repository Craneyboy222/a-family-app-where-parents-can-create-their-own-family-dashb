export type User = {
  id: number;
  name: string;
  email: string;
  role: 'Parent' | 'Child' | 'Grandparent';
};