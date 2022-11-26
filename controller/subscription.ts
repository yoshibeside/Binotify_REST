import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import {
  acceptSubscription,
  getSubscriptions,
  rejectSubscription,
} from "../service/binotify-soap";
import Prisma from "../service/prisma";

class SubscriptionController {
  _req: Request<{}, {}, any>;
  _res: Response;

  prisma: PrismaClient;

  constructor(req: Request<{}, any, any>, res: Response) {
    this._req = req;
    this._res = res;
    this.prisma = Prisma.client;
  }

  async getSubscriptions(): Promise<void> {
    const data = await getSubscriptions();
    this._res.json({
      isError: false,
      message: "Get Subscriptions Success",
      data,
    });
  }

  async acceptSubscription(): Promise<void> {
    const { creator_id, subscriber_id } = this._req.params as {
      creator_id: number;
      subscriber_id: number;
    };
    const data = await acceptSubscription(creator_id, subscriber_id);
    this._res.json({
      isError: false,
      message: "Accept Subscription Success",
      data,
    });
  }

  async rejectSubscription(): Promise<void> {
    const { creator_id, subscriber_id } = this._req.params as {
      creator_id: number;
      subscriber_id: number;
    };
    const data = await rejectSubscription(creator_id, subscriber_id);
    this._res.json({
      isError: false,
      message: "Reject Subscription Success",
      data,
    });
  }
}

export default SubscriptionController;
