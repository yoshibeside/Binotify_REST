import { Request, Response } from "express";
import prisma from "../service/prisma";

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

export default {
  getArtists,
};
