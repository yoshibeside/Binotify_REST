import Zod from "../lib/zod";
import { Request, Response } from "express";
import CryptoJS from "crypto-js";
import JWTLib from "../lib/jwt";
import Err from "../types/errorMessage";
import prisma from "../service/prisma";
import { redisService } from "../service/redis";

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

  // cache singers
  const cache = redisService();
  if (cache) {
    cache.on("connect", () => {
      console.log("Redis client connected");
    });
    await prisma.user
      .findMany({
        where: { isAdmin: false },
        select: { userId: true, name: true },
      })
      .then((data) => {
        if (process.env.REDIS_DATA_KEY) {
          cache.set(process.env.REDIS_DATA_KEY, JSON.stringify(data));
          console.log(JSON.stringify(data));
          cache.quit();
        }
      });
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

export default {
  register,
  login,
};
