import { AuthService } from '../services/auth.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import config from '../config/index.js';

const setCookieAndRespond = (res, statusCode, message, user, token) => {
  const options = {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'strict',
    maxAge: config.jwtCookieExpiresIn * 24 * 60 * 60 * 1000,
  };

  res.cookie('token', token, options);

  res.status(statusCode).json({
    success: true,
    message,
    data: {
      user,
      token,
    },
  });
};

export const register = asyncHandler(async (req, res) => {
  const { user, token } = await AuthService.register(req.body);
  setCookieAndRespond(res, 201, 'User registered successfully', user, token);
});

export const login = asyncHandler(async (req, res) => {
  const { user, token } = await AuthService.login(req.body);
  setCookieAndRespond(res, 200, 'User logged in successfully', user, token);
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await AuthService.getMe(req.user.id);
  ApiResponse.success(res, { message: 'User retrieved successfully', data: user });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'strict',
  });
  ApiResponse.success(res, { message: 'Logged out successfully' });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const result = await AuthService.forgotPassword(req.body.email);
  ApiResponse.success(res, { message: result.message, data: result.resetToken ? { resetToken: result.resetToken } : null });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { user, token } = await AuthService.resetPassword(req.params.token, req.body.password);
  setCookieAndRespond(res, 200, 'Password reset successful', user, token);
});
