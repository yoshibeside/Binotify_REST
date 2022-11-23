import Auth from "../controller/auth";
import { AsyncRoute } from "../lib/asyncWrapper";
import { Router } from "express";

const AuthRouter = Router();


AuthRouter.post(
    "/login",
    AsyncRoute(async (req: any, res: any) => {
        await new Auth(req, res).login();
    })
);

AuthRouter.post(
    "/register",
    AsyncRoute(async (req: any, res: any) => {
        await new Auth(req, res).register();
    })
)

export default AuthRouter;