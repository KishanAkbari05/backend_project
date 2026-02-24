import * as ticketService from './ticket.service.js';

export const addTicket = async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    const result = await ticketService.addTicket(title, description, priority, req.user.id);

    return res.status(201).json({
      success: true,
      ticket: result
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllTickets = async (req, res) => {
  try {
    const tickets = await ticketService.getTicketsByRole(req.user.id, req.user.role);

    return res.status(200).json({
      success: true,
      tickets
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const setTicketToAssign = async (req, res) => {
  try {
    const ticket = await ticketService.assignTicketToUser(
      parseInt(req.params.id), req.body.userId, req.user.id, req.user.role
    );

    return res.status(200).json({
      success: true,
      ticket: ticket
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const updateTicketStatus = async (req, res) => {
  try {
    const ticket = await ticketService.updateTicketStatus(
      parseInt(req.params.id), req.body.status, req.user.id, req.user.role
    );

    return res.status(200).json({
      success: true,
      ticket: ticket
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteTicket = async (req, res) => {
  try {
    await ticketService.deleteTicket(parseInt(req.params.id), req.user.role);

    return res.status(204).send();
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};













