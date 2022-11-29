import { Router } from "express";
import { AsyncRoute, AsyncMiddleware } from "../lib/asyncWrapper";
import authenticateMiddleware from "../middleware/auth";
import SongController from "../controller/song";
import upload from "../middleware/multer";

// User
const UserRouter = Router();

UserRouter.use(AsyncMiddleware(authenticateMiddleware(false)));

// Song
const SongRouter = Router();

SongRouter.post(
  "/create",
  upload.single("audio"),
  AsyncRoute(async (req: any, res: any) => {
    await SongController.createSong(req, res);
  })
);

SongRouter.get(
  "/read",
  AsyncRoute(async (req: any, res: any) => {
    await SongController.readMany(req, res);
  })
);

SongRouter.patch(
  "/update/:songId",
  upload.single("audio"),
  AsyncRoute(async (req: any, res: any) => {
    await SongController.updateSong(req, res);
  })
);

SongRouter.delete(
  "/delete/:songId",
  AsyncRoute(async (req: any, res: any) => {
    await SongController.deleteSong(req, res);
  })
);

UserRouter.use("/song", SongRouter);

export default UserRouter;
