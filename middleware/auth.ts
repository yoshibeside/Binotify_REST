import { Request, Response, NextFunction } from "express";
import Err from "../types/errorMessage";
import prisma from "../service/prisma";
import t from "../lib/changeToken";

function authenticateMiddleware(Admin: boolean) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const token = t.translatedToken(req);

    if (!token) {
      throw new Err.UnauthenticatedError();
    }

    const prismaService = prisma;

    const user = await prismaService.user.findUnique({
      where: {
        userId: token.userid,
      },
    });

    if (Admin && !user!.isAdmin) {
      throw new Err.PermissionDeniedError();
    }

    if (user) {
      res.locals.user = user;
    }
    next();
  };
}

export default authenticateMiddleware;
