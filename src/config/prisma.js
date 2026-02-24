// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();
// exports.module = prisma

import Prisma from '@prisma/client';

const { PrismaClient } = Prisma;
export const prisma = new PrismaClient();