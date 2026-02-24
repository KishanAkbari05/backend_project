import { prisma } from '../config/prisma.js';

export const addCommentToTicket = async (ticketId, comment, userId, userRole) => {
  const ticketExists = await prisma.tickets.findUnique({
    where: { id: ticketId }
  });

  if (!ticketExists) {
    throw {
      status: 404,
      message: 'Ticket not found'
    };
  }

  const canCommentOnTicket = await validateCommentAccess(ticketId, userId, userRole);
  if (!canCommentOnTicket) {
    throw {
      status: 403,
      message: 'No permission to comment on this ticket'
    };
  }

  const newComment = await prisma.ticket_comments.create({
    data: {
      comment: comment,
      ticket_id: ticketId,
      user_id: userId
    },
    include: {
      users: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      }
    }
  });

  return newComment;
};

export const getTicketComments = async (ticketId, userId, userRole) => {
  const ticketExists = await prisma.tickets.findUnique({
    where: { id: ticketId }
  });

  if (!ticketExists) {
    throw {
      status: 404,
      message: 'Ticket not found'
    };
  }

  const canAccessTicket = await validateCommentAccess(ticketId, userId, userRole);
  if (!canAccessTicket) {
    throw {
      status: 403,
      message: 'No permission to view comments'
    };
  }

  const comments = await prisma.ticket_comments.findMany({
    where: { ticket_id: ticketId },
    include: {
      users: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      }
    }
  });

  return comments;
};

export const editComment = async (commentId, newComment, userId, role) => {
  const commentExists = await prisma.ticket_comments.findUnique({
    where: { id: commentId }
  });

  if (!commentExists) {
    throw {
      status: 404,
      message: 'Comment not found'
    };
  }

  const isAuthor = commentExists.user_id === userId;
  const isManager = role === 'MANAGER';

  if (!isAuthor && !isManager) {
    throw {
      status: 403,
      message: 'Only manager or auther can edit this comment'
    };
  }

  const updatedComment = await prisma.ticket_comments.update({
    where: { id: commentId },
    data: { comment: newComment },
    include: {
      users: {
        include: {
          rolse: {
            select: { id: true, name: true }
          }
        }
      }
    }
  });

  return updatedComment
};

export const deleteComment = async (commentId, userId, role) => {
  const commentExists = await prisma.ticket_comments.findUnique({
    where: { id: commentId }
  });

  if (!commentExists) {
    throw {
      status: 404,
      message: 'Comment not found'
    };
  }

  const isAuthor = commentExists.user_id === userId;
  const isManager = role === 'MANAGER';

  if (!isAuthor && !isManager) {
    throw {
      status: 403,
      message: 'Only manager or auther can delete comment'
    };
  }

  await prisma.ticket_comments.delete({
    where: { id: commentId }
  });
};

const validateCommentAccess = async (ticketId, userId, userRole) => {
  if (userRole === 'MANAGER') return true;

  const ticket = await prisma.tickets.findUnique({ where: { id: ticketId } });
  if (!ticket) return false;
  
  if (userRole === 'SUPPORT')  return ticket.assigned_to === userId;
  if (userRole === 'USER') return ticket.created_by === userId;
  
  return false;
};
