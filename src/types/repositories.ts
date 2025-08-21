import { User, Family, Chore } from './models';

export interface UserRepository {
  findById(userId: number): Promise<User | null>;
  createUser(user: Omit<User, 'userId'>): Promise<User>;
}

export interface FamilyRepository {
  findById(familyId: number): Promise<Family | null>;
  createFamily(family: Omit<Family, 'familyId'>): Promise<Family>;
}

export interface ChoreRepository {
  findByFamilyId(familyId: number): Promise<Chore[]>;
  createChore(chore: Omit<Chore, 'choreId'>): Promise<Chore>;
}