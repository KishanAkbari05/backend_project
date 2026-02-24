import express from 'express';
import cors from 'cors';
import authRouter from './src/auth/auth.routes.js';
import userRouter from './src/user/user.routes.js';
import ticketRouter from './src/ticket/ticket.routes.js';
import commentRouter from './src/comment/comment.routes.js';
import cookieParser from 'cookie-parser';
import 'dotenv/config'; 
import { verifyToken } from './middlewares/token.middleware.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/users', verifyToken, userRouter);
app.use('/auth', authRouter);
app.use('/', verifyToken, ticketRouter);
app.use('/', verifyToken, commentRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});



