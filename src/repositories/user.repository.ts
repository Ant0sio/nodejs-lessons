import { ApiError } from "../errors/api.error";
import { IUser } from "../interfaces/user.interface";
import { User } from "../models/user.models";

class UserRepository {
  public async getAllUsers(): Promise<IUser[]> {
    return await User.find({});
  }
  public async getById(userId): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new ApiError("User not found", 404);
    }
    return user;
  }
  public async create(dto): Promise<IUser> {
    return await User.create(dto);
  }

  public async updateById(userId, dto): Promise<IUser> {
    const user = await User.findByIdAndUpdate(userId, dto, { new: true });
    if (!user) {
      throw new ApiError("User not found", 404);
    }
    return user;
  }
  public async deleteById(userId): Promise<void> {
    await User.deleteOne({ _id: userId });
  }
  public async getByEmail(email: string): Promise<IUser | null> {
    return await User.findOne({ email });
  }
}

export const userRepository = new UserRepository();
