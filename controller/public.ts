import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import Prisma from "../service/prisma";

class Public {
  // Data type definition
  _req: Request<{}, {}, any>;
  _res: Response;
  prisma: PrismaClient;

  constructor(req: Request<{}, {}, any>, res: Response) {
    this._req = req;
    this._res = res;
    this.prisma = Prisma.client;
  }

  async getPenyanyi() {
    const penyanyi = await this.prisma.user.findMany({
      where: { isAdmin: false },
      select: { userId: true, name: true },
    });
    this._res.json({
      isError: false,
      message: "Get Penyanyi List Success",
      data: {
        artists: penyanyi,
      },
    });
  }
}

export default Public;
