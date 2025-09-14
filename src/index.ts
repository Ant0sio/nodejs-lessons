import express, { NextFunction, Request, Response } from "express";
import * as mongoose from "mongoose";

import { config } from "./configs/config";
import { ApiError } from "./errors/api.error";
import { authRouter } from "./routers/auth.router";
import { userRouter } from "./routers/user.router";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/users", userRouter);

app.use(
  "/",
  (err: ApiError, req: Request, res: Response, next: NextFunction) => {
    return res.status(err.status).send(err.message);
  },
);

process.on("uncaughtException", (error: Error) => {
  console.log(error.message);
  process.exit(1);
});

app.listen(config.APP_PORT, () => {
  mongoose.connect(config.MONGO_URI);
  console.log(`App listening http://${config.APP_HOST}:${config.APP_PORT}`);
});
