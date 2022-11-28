import Auth from "../controller/auth";
import { AsyncRoute } from "../lib/asyncWrapper";
import { Router } from "express";

const AuthRouter = Router();

AuthRouter.post(
  "/login",
  AsyncRoute(async (req: any, res: any) => {
    await Auth.login(req, res);
  })
);

AuthRouter.post(
  "/register",
  AsyncRoute(async (req: any, res: any) => {
    await Auth.register(req, res);
  })
);

export default AuthRouter;
