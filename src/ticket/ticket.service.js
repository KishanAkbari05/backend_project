import { prisma } from '../config/prisma.js';

const VALID_STATUS_TRANSITIONS = {
  'OPEN': ['IN_PROGRESS'],
  'IN_PROGRESS': ['RESOLVED'],
  'RESOLVED': ['CLOSED'],
  'CLOSED': []
};

export const addTicket = async (title, description, priority, userId) => {
  const newTicket = await prisma.tickets.create({
    data: {
      title: title,
      description: description,
      priority: priority,
      status: 'OPEN',
      created_by: userId,
      assigned_to: null
    },
    include: {
      createdBy: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      },
      assignedTo: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      }
    }
  });

  return newTicket;
};

export const getTicketsByRole = async (userId, userRole) => {
  let query = {};

  if (userRole === 'MANAGER') {
    query = {};
  } else if (userRole === 'SUPPORT') {
    query = {
      assigned_to: userId
    };
  } else if (userRole === 'USER') {
    query = {
      created_by: userId
    };
  }

  const tickets = await prisma.tickets.findMany({
    where: query,
    include: {
      createdBy: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      },
      assignedTo: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      }
    }
  });

  return tickets;
};

export const assignTicketToUser = async (ticketId, assigneeId, performingUserId, performingUserRole) => {
  const ticketExists = await prisma.tickets.findUnique({
    where: { id: ticketId }
  });

  if (!ticketExists) {
    throw {
      status: 404,
      message: 'Ticket not found'
    };
  }

  const userExists = await prisma.users.findUnique({
    where: { id: assigneeId },
    include: {
      rolse: {
        select: { name: true }
      }
    }
  });

  if (!userExists) {
    throw {
      status: 404,
      message: 'User not found'
    };
  }

  if (userExists.rolse.name === 'USER') {
    throw {
      status: 400,
      message: 'Cannot assign tickets to users with role USER'
    };
  }

  const updatedTicket = await prisma.tickets.update({
    where: { id: ticketId },
    data: {
      assigned_to: assigneeId
    },
    include: {
      createdBy: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      },
      assignedTo: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      }
    }
  });

  return formatTicketResponse(updatedTicket);
};

export const updateTicketStatus = async (ticketId, newStatus, performingUserId, performingUserRole) => {
  const ticketExists = await prisma.tickets.findUnique({
    where: { id: ticketId }
  });

  if (!ticketExists) {
    throw {
      status: 404,
      message: 'Ticket not found'
    };
  }

  const currentStatus = ticketExists.status;

  if (!VALID_STATUS_TRANSITIONS[currentStatus] || !VALID_STATUS_TRANSITIONS[currentStatus].includes(newStatus)) {
    throw {
      status: 400,
      message: `Cannot transition from ${currentStatus} to ${newStatus}`
    };
  }

  const updatedTicket = await prisma.tickets.update({
    where: { id: ticketId },
    data: { status: newStatus }
  });

  await prisma.ticket_status_logs.create({
    data: {
      ticket_id: ticketId,
      old_status: currentStatus,
      new_status: newStatus,
      changed_by: performingUserId
    }
  });

  const result = await prisma.tickets.findUnique({
    where: { id: ticketId },
    include: {
      createdBy: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      },
      assignedTo: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      }
    }
  });

  return formatTicketResponse(result);
};

export const removeTicket = async (ticketId, performingUserRole) => {
  if (performingUserRole !== 'MANAGER') {
    throw {
      status: 403,
      message: 'Only managers can delete tickets'
    };
  }

  const ticketExists = await prisma.tickets.findUnique({
    where: { id: ticketId }
  });

  if (!ticketExists) {
    throw {
      status: 404,
      message: 'Ticket not found'
    };
  }

  await prisma.tickets.delete({
    where: { id: ticketId }
  });
};
