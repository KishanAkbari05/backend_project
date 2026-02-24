import express from 'express';
import {
  addTicket,
  getAllTickets,
  setTicketToAssign,
  updateTicketStatus,
  deleteTicket
} from './ticket.controller.js';
import { requireRole } from '../../middlewares/token.middleware.js';
import { ticketValidations, validationMiddleware } from '../config/validation.js';

const ticketRouter = express.Router();

ticketRouter.get('/tickets', getAllTickets);
ticketRouter.patch('/tickets/:id/assign', requireRole('MANAGER', 'SUPPORT'), ticketValidations.assign, validationMiddleware, setTicketToAssign);
ticketRouter.patch('/tickets/:id/status', requireRole('MANAGER', 'SUPPORT'), ticketValidations.updateStatus, validationMiddleware, updateTicketStatus);
ticketRouter.post('/tickets', requireRole('USER', 'MANAGER'), ticketValidations.create, validationMiddleware, addTicket);
ticketRouter.delete('/tickets/:id', requireRole('MANAGER'), ticketValidations.delete, validationMiddleware, deleteTicket);

export default ticketRouter;