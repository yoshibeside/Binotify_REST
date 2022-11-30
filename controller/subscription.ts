import { Request, Response } from "express";
import soap from "../service/binotify-soap";
import { Subscription, ArtistByID } from "../types/request";
import prisma from "../service/prisma";

async function getSubscriptions(_: Request<{}, any, any>, res: Response) {
  const data = await soap.getSubscriptions();

  let query: ArtistByID[] = [];
  query = data.subscription.map((sub: Subscription) => {
    return {
      userId: sub.creator_id,
    };
  });
  if (query.length > 0) {
    const result = await prisma.user
      .findMany({
        where: {
          OR: query,
        },
        select: {
          userId: true,
          name: true,
        },
      })
      .then((users) => {
        return data.subscription.map((sub: Subscription) => {
          let user = users.find((user) => user.userId === sub.creator_id);
          if (user) {
            return {
              ...sub,
              name: user.name,
            };
          } else {
            return;
          }
        });
      });
    res.json({
      isError: false,
      message: "Get Subscriptions Success",
      data: result,
    });
  } else {
    res.json({
      isError: false,
      message: "There is no subscription",
      data: {},
    });
  }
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

export default {
  getSubscriptions,
  acceptSubscription,
  rejectSubscription,
};
