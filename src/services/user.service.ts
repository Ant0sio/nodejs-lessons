import { ApiError } from "../errors/api.error";
import { IUser } from "../interfaces/user.interface";
import { userRepository } from "../repositories/user.repository";

class UserService {
  public async getAllUsers(): Promise<IUser[]> {
    return await userRepository.getAllUsers();
  }
  public async getById(userId: number): Promise<IUser> {
    return await userRepository.getById(userId);
  }
  public async create(dto: IUser): Promise<IUser> {
    if (dto.name.length > 3 && dto.age > 3 && typeof dto.status === "boolean") {
      return await userRepository.create(dto);
    } else {
      throw new ApiError("User not valid", 400);
    }
  }
  public async updateById(userId: number, dto: IUser): Promise<IUser> {
    if (dto.name.length > 2 && dto.age > 0 && typeof dto.status === "boolean") {
      return await userRepository.updateById(userId, dto);
    } else {
      throw new ApiError("User not valid", 400);
    }
  }
  public async deleteById(userId: number): Promise<IUser[]> {
    return await userRepository.deleteById(userId);
  }
}

export const userService = new UserService();
