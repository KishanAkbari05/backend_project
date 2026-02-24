import express from 'express';
import { login } from './auth.controller.js';
import { authValidations, validationMiddleware } from '../config/validation.js';

const authRouter = express.Router();

authRouter.post('/login', authValidations.login, validationMiddleware, login);

export default authRouter;