import { UserService } from '../services/user.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getUsers = asyncHandler(async (req, res) => {
  const result = await UserService.getAllUsers(req.query);
  ApiResponse.success(res, { message: 'Users retrieved successfully', data: result });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await UserService.getUserById(req.params.id);
  ApiResponse.success(res, { message: 'User retrieved successfully', data: user });
});

export const updateUser = asyncHandler(async (req, res) => {
  const user = await UserService.updateUser(req.params.id, req.body);
  ApiResponse.success(res, { message: 'User updated successfully', data: user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  await UserService.deleteUser(req.params.id);
  ApiResponse.success(res, { message: 'User deleted' });
});
