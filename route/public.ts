import { Router } from "express";
import { AsyncRoute } from "../lib/asyncWrapper";
import ArtistController from "../controller/artist";
import SongController from "../controller/song";

const PublicRouter = Router();

PublicRouter.get(
  "/penyanyi",
  AsyncRoute(async (req: any, res: any) => {
    await ArtistController.getArtists(req, res);
  })
);

PublicRouter.get(
  "/song",
  AsyncRoute(async (req: any, res: any) => {
    await SongController.getSubscribedSong(req, res);
  })
);

PublicRouter.get(
  "/admin/email",
  AsyncRoute(async (req: any, res: any) => {
    await ArtistController.getAdminEmail(req, res);
  })
);

export default PublicRouter;
