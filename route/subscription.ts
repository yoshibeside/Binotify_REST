import { Request, Response, Router } from "express";
import SubscriptionController from "../controller/subscription";
import { AsyncRoute } from "../lib/asyncWrapper";

const SubscriptionRouter = Router();

SubscriptionRouter.get(
  "/",
  AsyncRoute(async (req: Request<{}, {}, any>, res: Response) => {
    await new SubscriptionController(req, res).getSubscriptions();
  })
);

SubscriptionRouter.put(
  "/:creator_id/:subscriber_id/accept",
  AsyncRoute(async (req: Request<{}, {}, any>, res: Response) => {
    await new SubscriptionController(req, res).acceptSubscription();
  })
);

SubscriptionRouter.put(
  "/:creator_id/:subscriber_id/reject",
  AsyncRoute(async (req: Request<{}, {}, any>, res: Response) => {
    await new SubscriptionController(req, res).rejectSubscription();
  })
);

export default SubscriptionRouter;
