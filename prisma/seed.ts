import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with a family app where parents can create their own family dashboard that they can add features to that can be used by the whole family e.g. dinner schedule, chores, pocket money, family calendar etc. The app is loaded with helpful features and has a membership for each member of the family ie mum, dad, kids, grandparents", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
