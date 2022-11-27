import { Router } from "express";
import { AsyncRoute } from "../lib/asyncWrapper";
import Public from "../controller/public";

const PublicRouter = Router();

PublicRouter.get(
  "/penyanyi",
  AsyncRoute(async (req: any, res: any) => {
    await new Public(req, res).getPenyanyi();
  })
);

export default PublicRouter;
