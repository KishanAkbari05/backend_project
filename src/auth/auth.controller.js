import * as authService from "./auth.service.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await authService.login(email, password);

    return res.status(200).json({
      success: true,
      token: user.token,
      user: user.user
    });
  } catch (error) {
    return res.status(error.status || 400).json({
      success: false,
      message: error.message
    });
  }
};