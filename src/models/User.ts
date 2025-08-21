import prisma from '../lib/database';

export const getAllUsers = async () => {
  return await prisma.user.findMany();
};

export const createUser = async (data: any) => {
  return await prisma.user.create({ data });
};

export const getUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: {
      email,
    },
  });
};