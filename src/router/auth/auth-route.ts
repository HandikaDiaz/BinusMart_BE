import { Router } from "express";
import * as authController from "../../controllers/auth-controller";

const authRouter = Router();

authRouter.post('/register', authController.Register);
authRouter.post('/login', authController.Login);
authRouter.post("/logout", authController.Logout);

export default authRouter;