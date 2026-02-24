import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';

export const addUser = async (data) => {
  const user = await prisma.users.findUnique({
    where: { email: data.email }
  });

  if (user) {
    throw {
      status: 400,
      message: 'Email already exists'
    };
  }

  const role = await prisma.roles.findUnique({
    where: { name: data.role }
  });

  if (!role) {
    throw {
      status: 400,
      message: 'Role not found'
    };
  }

  const hashedPassword = await bcrypt.hash(data.password, process.env.SALT);

  const newUser = await prisma.users.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      roleId: role.id
    },
    include: {
      rolse: {
        select: { id: true, name: true }
      }
    }
  });

  return newUser
};

export const getAllUsers = async () => {
  const allUsers = await prisma.users.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      created_at: true,
      rolse: {
        select: { id: true, name: true }
      }
    }
  });

  return allUsers
}