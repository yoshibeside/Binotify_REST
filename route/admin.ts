import { Router } from "express";
import { AsyncMiddleware } from "../lib/asyncWrapper";
import authenticateMiddleware from "../middleware/auth";

const AdminRouter = Router();

AdminRouter.use(AsyncMiddleware(authenticateMiddleware(true)));

export default AdminRouter;
