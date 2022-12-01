import Zod from "../lib/zod";
import { Request, Response } from "express";
import CryptoJS from "crypto-js";
import JWTLib from "../lib/jwt";
import Err from "../types/errorMessage";
import prisma from "../service/prisma";
import redisService from "../service/redis";

async function register(
  req: Request<{}, {}, any>,
  res: Response
): Promise<void> {
  const { username, name, email, password } = Zod.registerSchema.parse(
    req.body
  );
  const usernameExist = await prisma.user.findMany({
    where: {
      OR: [{ username: username }, { email: email }],
    },
  });
  // if username has been used
  if (usernameExist[0])
    throw new Err.BadRequestError("Username or Email has been taken");
  // username not been used create user in database
  const user = await prisma.user.create({
    data: {
      username,
      name,
      password: CryptoJS.SHA256(password).toString(),
      email,
      isAdmin: false,
    },
  });

  // check if key exists
  const result = await redisService.get("getArtists");
  if (result) {
    redisService.del("getArtists");
  }

  res.json({
    isError: false,
    message: "Register Success",
    data: user.username,
  });
}

async function login(req: Request<{}, {}, any>, res: Response) {
  const { username, password } = Zod.loginSchema.parse(req.body);

  const user = await prisma.user.findUnique({
    where: {
      username: username,
    },
  });

  if (!user) throw new Err.LoginError();

  if (CryptoJS.SHA256(password).toString() !== user.password) {
    throw new Err.LoginError();
  } else {
    const token = JWTLib.makeToken({
      userid: user.userId,
      username: user.username,
    });
    res.json({
      isError: false,
      message: "Login Success",
      data: {
        user: {
          userId: user.userId,
          username: user.username,
          name: user.name,
          isAdmin: user.isAdmin,
        },
        token: token,
      },
    });
  }
}

async function self(_: Request<{}, {}, any>, res: Response) {
  const user = res.locals.user;
  res.json({
    isError: false,
    message: "Get User Success",
    data: {
      userId: user.userId,
      username: user.username,
      name: user.name,
      isAdmin: user.isAdmin,
    },
  });
}

export default {
  register,
  login,
  self,
};
