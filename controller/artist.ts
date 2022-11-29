import { Request, Response } from "express";
import prisma from "../service/prisma";
import Err from "../types/errorMessage";
import soap from "../service/binotify-soap";
import { SongsSubscribedRes, Penyanyi } from "../types/request";

async function getArtists(_: Request<{}, {}, any>, res: Response) {
  const penyanyi = await prisma.user.findMany({
    where: { isAdmin: false },
    select: { userId: true, name: true },
  });
  res.json({
    isError: false,
    message: "Get Artists List Success",
    data: {
      artists: penyanyi,
    },
  });
}

async function getSubscribedArtist(req: Request<{}, {}, any>, res: Response) {
  const { subscriber_id } = req.params as {
    subscriber_id: number;
  };
  const validation: SongsSubscribedRes =
    await soap.getSubscriptionBySubscriberId(subscriber_id);
  let getData: Penyanyi[] = [];
  validation.subscription.map((item) => {
    getData.push({ penyanyiId: item.creator_id });
  });
  if (getData.length > 0) {
    const result = await prisma.song.findMany({
      where: {
        OR: getData,
      },
    });
    res.json({
      isError: false,
      message: "Get Penyanyi List Success",
      data: {
        artists: result,
      },
    });
  } else {
    throw new Err.BadRequestError("User not subscribed to any artist");
  }
}

export default {
  getArtists,
  getSubscribedArtist,
};
