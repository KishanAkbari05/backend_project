import { body, param, validationResult } from 'express-validator';

export const validationMiddleware = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

export const authValidations = {
  login: [
    body('email')
      .isEmail()
      .withMessage('Enter valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters')
  ]
};

export const userValidations = {
  create: [
    body('name')
      .isLength({ min: 2 })
      .withMessage('Name must be at least 2 characters'),
    body('email')
      .isEmail()
      .withMessage('Enter valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
    body('role')
      .isIn(['MANAGER', 'SUPPORT', 'USER'])
      .withMessage('Role must be MANAGER, SUPPORT, or USER')
  ]
};

export const ticketValidations = {
  create: [
    body('title')
      .isLength({ min: 5 })
      .withMessage('Title must be at least 5 characters'),
    body('description')
      .isLength({ min: 10 })
      .withMessage('Description must be at least 10 characters'),
    body('priority')
      .isIn(['LOW', 'MEDIUM', 'HIGH', 'URGENT'])
      .withMessage('Priority must be LOW, MEDIUM, HIGH, or URGENT')
  ]
};

export const commentValidations = {
  create: [
    body('comment')
      .isLength({ min: 1, max: 1000 })
      .withMessage('Comment must be between 1 and 1000 characters')
  ],
  update: [
    body('comment')
      .isLength({ min: 1, max: 1000 })
      .withMessage('Comment must be between 1 and 1000 characters')
  ],
};
