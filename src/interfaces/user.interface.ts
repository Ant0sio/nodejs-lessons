import { RoleEnum } from "../enums/role.enum";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  age: number;
  role: RoleEnum;
  isVerified: string;
  isDeleted: string;
  phone?: string;
  creatAd?: Date;
  updateAd?: Date;
}
