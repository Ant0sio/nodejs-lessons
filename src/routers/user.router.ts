import { Router } from "express";

import { userController } from "../controllers/user.controller";
import { bodyValidatorMiddleware } from "../middlewares/bodyValidatorMiddleware";
import { commonMiddleware } from "../middlewares/common.middleware";
import { userValidator } from "../validators/userValidator";

const router = Router();

router.get("/", userController.getAllUsers);

router.get(
  "/:userId",
  commonMiddleware.isValid("userId"),
  userController.getById,
);

router.post("/", bodyValidatorMiddleware(userValidator), userController.create);

router.put(
  "/:userId",
  bodyValidatorMiddleware(userValidator),
  commonMiddleware.isValid("userId"),
  userController.updateById,
);

router.delete(
  "/:userId",
  commonMiddleware.isValid("userId"),
  userController.deleteById,
);

export const userRouter = router;
