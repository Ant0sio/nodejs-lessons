import { NextFunction, Request, Response } from "express";
import { ObjectSchema } from "joi";

import { ApiError } from "../errors/api.error";

export const bodyValidatorMiddleware = (schema: ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const { value, error } = schema.validate(req.body, { abortEarly: false });
      if (error) {
        throw new ApiError("Body not valid", 400);
      }
      req.body = value;
      next();
    } catch (error) {
      next(error);
    }
  };
};
