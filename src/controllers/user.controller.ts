import { NextFunction, Request, Response } from "express";

import { IUser } from "../interfaces/user.interface";
import { userService } from "../services/user.service";

class UserController {
  public async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await userService.getAllUsers();
      res.json(data);
    } catch (error) {
      next(error);
    }
  }
  public async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.params.userId);
      const result = await userService.getById(userId);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
  public async create(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = req.body as IUser;
      const result = await userService.create(dto);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  public async updateById(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.params.userId);
      const dto = req.body as IUser;
      const result = await userService.updateById(userId, dto);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
  public async deleteById(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = Number(req.params.userId);
      const result = await userService.deleteById(userId);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
