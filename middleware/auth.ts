import { Request, Response, NextFunction } from 'express';
import JWTLib from '../lib/jwt';
import { PrismaClient } from "@prisma/client";
import Err from "../types/errorMessage";


function authenticateMiddleware (Admin:boolean) {
    return async (req: Request, res: Response, next: NextFunction) => {
        const {autohorization} = req.headers;

        if (!autohorization) {
            throw new Err.UnauthenticatedError;
        }
        const token = JWTLib.verify(autohorization[0]!);

        const prisma = new PrismaClient();

        const user = (await prisma.user.findUnique({
            where: {
                userId: token.id,
            },
        })) ;

        if (Admin && !user!.isAdmin) {
            throw new Err.PermissionDeniedError();
        }

        res.locals = user!;
        next()
    }
}

export default authenticateMiddleware;