import express from 'express';
import {
  addCommentToTicket,
  getTicketComments,
  editComment,
  deleteComment
} from './comment.controller.js';
import { commentValidations, validationMiddleware } from '../config/validation.js';

const commentRouter = express.Router();

commentRouter.post('/tickets/:id/comments', commentValidations.create, validationMiddleware, addCommentToTicket);
commentRouter.get('/tickets/:id/comments', commentValidations.create, validationMiddleware, getTicketComments);
commentRouter.delete('/comments/:id', commentValidations.delete, validationMiddleware, deleteComment);
commentRouter.patch('/comments/:id', commentValidations.update, validationMiddleware, editComment);

export default commentRouter;

