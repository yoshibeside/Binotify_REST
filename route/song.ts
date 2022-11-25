import { Router } from "express";
import { AsyncRoute, AsyncMiddleware } from "../lib/asyncWrapper";
import authenticateMiddleware from "../middleware/auth";
import Song from "../controller/song";

// User
const UserRouter = Router();

UserRouter.use(AsyncMiddleware(authenticateMiddleware(false)));

// Song
const SongRouter = Router();

SongRouter.post(
  "/create",
  AsyncRoute(async (req: any, res: any) => {
    await new Song(req, res).create();
  })
);

SongRouter.get(
  "/read",
  AsyncRoute(async (req: any, res: any) => {
    await new Song(req, res).readMany();
  })
);

SongRouter.patch(
  "/update/:songId",
  AsyncRoute(async (req: any, res: any) => {
    await new Song(req, res).update(Number(req.params.songId));
  })
);

SongRouter.delete(
  "/delete/:songId",
  AsyncRoute(async (req: any, res: any) => {
    await new Song(req, res).delete(Number(req.params.songId));
  })
);

UserRouter.use("/penyanyi", SongRouter);

export default UserRouter;
