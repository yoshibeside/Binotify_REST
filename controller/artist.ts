import { Request, Response } from "express";
import prisma from "../service/prisma";

async function getPenyanyi(_: Request<{}, {}, any>, res: Response) {
  const penyanyi = await prisma.user.findMany({
    where: { isAdmin: false },
    select: { userId: true, name: true },
  });
  res.json({
    isError: false,
    message: "Get Penyanyi List Success",
    data: {
      artists: penyanyi,
    },
  });
}

export default {
  getPenyanyi,
};
