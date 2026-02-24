import * as userService from './user.service.js'

export const addUser = async (req, res) => {
  try {
    const user = await userService.addUser(req.body);

    return res.status(201).json({
      success: true,
      user: user
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();

    return res.status(200).json({
      success: true,
      users
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};