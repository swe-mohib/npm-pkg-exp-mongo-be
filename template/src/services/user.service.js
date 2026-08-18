import User from '../models/user.model.js';
import ApiError from '../utils/ApiError.js';

export class UserService {
  static async getAllUsers(query = {}) {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;
    const skip = (page - 1) * limit;

    const users = await User.find({}).select('-password').skip(skip).limit(limit);
    const total = await User.countDocuments({});

    return {
      users,
      total,
      page,
      pages: Math.ceil(total / limit)
    };
  }

  static async getUserById(id) {
    const user = await User.findById(id).select('-password');
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  static async updateUser(id, updateData) {
    const user = await User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true }).select('-password');
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  static async deleteUser(id) {
    const user = await User.findByIdAndDelete(id);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }
}
