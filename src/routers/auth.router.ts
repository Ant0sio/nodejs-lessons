import { Router } from "express";

import { authController } from "../controllers/auth.controller";
import { bodyValidatorMiddleware } from "../middlewares/bodyValidatorMiddleware";
import { userValidator } from "../validators/userValidator";

const router = Router();

router.post(
  "/sign-up",
  bodyValidatorMiddleware(userValidator),
  authController.signUp,
);
router.post("/sign-in", authController.signIn);

export const authRouter = router;
