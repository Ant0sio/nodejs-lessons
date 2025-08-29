import { IUser } from "../interfaces/user.interface";
import { userRepository } from "../repositories/user.repository";

class UserService {
  public async getAllUsers(): Promise<IUser[]> {
    return await userRepository.getAllUsers();
  }
  public async getById(userId): Promise<IUser> {
    return await userRepository.getById(userId);
  }
  public async create(dto: IUser): Promise<IUser> {
    return await userRepository.create(dto);
  }
  public async updateById(userId, dto: IUser): Promise<IUser> {
    return await userRepository.updateById(userId, dto);
  }
  public async deleteById(userId): Promise<void> {
    return await userRepository.deleteById(userId);
  }
}

export const userService = new UserService();
