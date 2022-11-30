import { Request, Response, Router } from "express";
import { AsyncMiddleware, AsyncRoute } from "../lib/asyncWrapper";
import SubscriptionController from "../controller/subscription";
import authenticateMiddleware from "../middleware/auth";

const AdminRouter = Router();
const SubscriptionRouter = Router();

AdminRouter.use(AsyncMiddleware(authenticateMiddleware(true)));

SubscriptionRouter.get(
  "",
  AsyncRoute(async (req: Request<{}, {}, any>, res: Response) => {
    await SubscriptionController.getSubscriptions(req, res);
  })
);

SubscriptionRouter.put(
  "/:creator_id/:subscriber_id/accept",
  AsyncRoute(async (req: Request<{}, {}, any>, res: Response) => {
    await SubscriptionController.acceptSubscription(req, res);
  })
);

SubscriptionRouter.put(
  "/:creator_id/:subscriber_id/reject",
  AsyncRoute(async (req: Request<{}, {}, any>, res: Response) => {
    await SubscriptionController.rejectSubscription(req, res);
  })
);

AdminRouter.use("/subscription", SubscriptionRouter);

export default AdminRouter;
