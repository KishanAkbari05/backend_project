import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';

const JWT_SECRET = process.env.JWT_SECRET || "AK@18";

export const login = async (email, password) => {
  const user = await prisma.users.findUnique({
    where: { email },
    include: {
      rolse: {
        select: { 
          id: true,
          name: true
        }
      }
    }
  });

  if (!user) {
    throw {
      status: 401,
      message: 'Invalid credentials'
    };
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    throw {
      status: 401,
      message: 'Invalid credentials'
    };
  }

  const tokenData = {
    id: user.id,
    email: user.email,
    role: user.rolse.name
  };

  const generateToken = jwt.sign(tokenData, JWT_SECRET, { expiresIn: '1d' });

  return {
    token: generateToken,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.rolse.name
    }
  };
};