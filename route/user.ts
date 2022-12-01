import Auth from "../controller/auth";
import { AsyncMiddleware, AsyncRoute } from "../lib/asyncWrapper";
import { Router } from "express";
import authenticateMiddleware from "../middleware/auth";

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

const ProtectedAuthRouter = Router();
ProtectedAuthRouter.use(AsyncMiddleware(authenticateMiddleware(false)));

ProtectedAuthRouter.get(
  "/self",
  AsyncRoute(async (req: any, res: any) => {
    await Auth.self(req, res);
  })
);

AuthRouter.use(ProtectedAuthRouter);

export default AuthRouter;
