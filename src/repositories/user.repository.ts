import { ApiError } from "../errors/api.error";
import { IUser } from "../interfaces/user.interface";
import { read, write } from "../services/fs.service";

class UserRepository {
  public async getAllUsers(): Promise<IUser[]> {
    return await read();
  }
  public async getById(userId: number): Promise<IUser> {
    const users = await read();
    const user = users.find((user) => user.id === userId);
    if (!user) {
      throw new ApiError("User not found", 404);
    }
    return user;
  }
  public async create(dto: IUser): Promise<IUser> {
    const users = await read();
    const newUser = {
      id: users[users.length - 1].id + 1,
      name: dto.name,
      age: dto.age,
      status: dto.status,
    };
    users.push(newUser);
    await write(users);
    return newUser;
  }

  public async updateById(userId: number, dto: IUser): Promise<IUser> {
    const users = await read();
    const userIndex = users.findIndex((user) => user.id === userId);
    if (!users[userIndex]) {
      throw new ApiError("User not found", 404);
    }
    users[userIndex].name = dto.name;
    users[userIndex].age = dto.age;
    users[userIndex].status = dto.status;
    await write(users);
    return users[userIndex];
  }
  public async deleteById(userId: number): Promise<IUser[]> {
    const users = await read();
    const userIndex = users.findIndex((user) => user.id === userId);
    if (!users[userIndex]) {
      throw new ApiError("User not found", 404);
    }
    users.splice(userIndex, 1);
    await write(users);
    return users;
  }
}

export const userRepository = new UserRepository();
