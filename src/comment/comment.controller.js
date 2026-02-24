import * as commentService from './comment.service.js';

export const addCommentToTicket = async (req, res) => {
  try {
    const commentToTicket = await commentService.addCommentToTicket(
      parseInt(req.params.id),
      req.body.comment,
      req.user.id,
      req.user.role
    );

    return res.status(201).json({
      success: true,
      comment: commentToTicket
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const getTicketComments = async (req, res) => {
  try {
    const comments = await commentService.getTicketComments(
      parseInt(req.params.id), req.user.id, req.user.role
    );
    return res.status(200).json({
      success: true,
      comments
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const editComment = async (req, res) => {
  try {
    const comment = await commentService.editComment(
      parseInt(req.params.id), req.body.comment, req.user.id, req.user.role
    );

    return res.status(200).json({
      success: true,
      comment: comment
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    await commentService.deleteComment(
      parseInt(req.params.id), req.user.id, req.user.role
    );

    return res.status(204).send();
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};