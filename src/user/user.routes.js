import express from 'express';
import { addUser, getAllUsers } from './user.controller.js';
import { requireRole } from '../../middlewares/token.middleware.js';
import { userValidations, validationMiddleware } from '../config/validation.js';

const userRouter = express.Router();

userRouter.post('/', requireRole('MANAGER'), userValidations.create, validationMiddleware, addUser);
userRouter.get('/', requireRole('MANAGER'), getAllUsers);

export default userRouter;