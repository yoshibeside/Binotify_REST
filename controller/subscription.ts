import { Request, Response } from "express";
import soap from "../service/binotify-soap";

async function getSubscriptions(_: Request<{}, any, any>, res: Response) {
  const data = await soap.getSubscriptions();
  res.json({
    isError: false,
    message: "Get Subscriptions Success",
    data,
  });
}

async function acceptSubscription(req: Request<{}, any, any>, res: Response) {
  const { creator_id, subscriber_id } = req.params as {
    creator_id: number;
    subscriber_id: number;
  };
  const data = await soap.acceptSubscription(creator_id, subscriber_id);
  res.json({
    isError: false,
    message: "Accept Subscription Success",
    data,
  });
}

async function rejectSubscription(req: Request<{}, any, any>, res: Response) {
  const { creator_id, subscriber_id } = req.params as {
    creator_id: number;
    subscriber_id: number;
  };
  const data = await soap.rejectSubscription(creator_id, subscriber_id);
  res.json({
    isError: false,
    message: "Reject Subscription Success",
    data,
  });
}

async function getSubscriptionById(req: Request<{}, any, any>, res: Response) {
  const { subscriber_id } = req.params as {
    subscriber_id: number;
  };
  const data = await soap.getSubscriptionBySubscriberId(subscriber_id);
  res.json({
    isError: false,
    message: "Artists Subscriptions Returned Success",
    data,
  });
}

export default {
  getSubscriptions,
  acceptSubscription,
  rejectSubscription,
  getSubscriptionById,
};
