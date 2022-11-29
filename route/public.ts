import { Router } from "express";
import { AsyncRoute } from "../lib/asyncWrapper";
import ArtistController from "../controller/artist";

const PublicRouter = Router();

PublicRouter.get(
  "/penyanyi",
  AsyncRoute(async (req: any, res: any) => {
    await ArtistController.getArtists(req, res);
  })
);

PublicRouter.get(
  "/penyanyi/subscriber/:subscriber_id",
  AsyncRoute(async (req: any, res: any) => {
    await ArtistController.getSubscribedArtist(req, res);
  })
);

export default PublicRouter;
