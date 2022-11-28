import { Router } from "express";
import { AsyncRoute } from "../lib/asyncWrapper";
import ArtistController from "../controller/artist";

const PublicRouter = Router();

PublicRouter.get(
  "/penyanyi",
  AsyncRoute(async (req: any, res: any) => {
    await ArtistController.getPenyanyi(req, res);
  })
);

export default PublicRouter;
