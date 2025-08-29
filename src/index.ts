import express, { NextFunction, Request, Response } from "express";

import { ApiError } from "./errors/api.error";
import { userRouter } from "./routers/user.router";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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

app.listen(3001, () => {
  console.log("App listening http://localhost:3001");
});

//Тут я створюю файл типу як база даних як було сказано в завданні
//
//  let users = [
//      {id:1,name: 'vasya', age: 31, status: false},
//      {id:2,name: 'petya', age: 30, status: true},
//      {id:3,name: 'kolya', age: 29, status: true},
//      {id:4,name: 'olya', age: 28, status: false},
//      {id:5,name: 'max', age: 30, status: true},
//      {id:6,name: 'anya', age: 31, status: false},
//      {id:7,name: 'oleg', age: 28, status: false},
//      {id:8,name: 'andrey', age: 29, status: true},
//      {id:9,name: 'masha', age: 30, status: true},
//      {id:10,name: 'olya', age: 31, status: false},
//      {id:11,name: 'max', age: 31, status: true}]

//  const foo=async ()=>{
//      await fsPromises.writeFile(path.join(__dirname,'usersDb.json'),JSON.stringify(users));
// }
//  foo();
