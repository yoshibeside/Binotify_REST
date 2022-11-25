import Zod from "../lib/zod";
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import CryptoJS from "crypto-js";
import JWTLib from "../lib/jwt";
import Err from "../types/errorMessage";
import Prisma from "../service/prisma";
import { RegisBodyRequest, LoginBodyRequest } from "../types/request";

class Auth {
  // Data type definition
  _req: Request<{}, {}, any>;
  _res: Response;
  prisma: PrismaClient;

  constructor(req: Request<{}, {}, any>, res: Response) {
    this._req = req;
    this._res = res;
    this.prisma = Prisma.client;
  }

  async register(): Promise<void> {
    const body: RegisBodyRequest = this._req.body;
    const resultValid = Zod.regisScheme.safeParse(body);
    const { username, name, email, password } = body;

    if (!resultValid.success) {
      const errMessage = JSON.parse(resultValid.error.message);

      throw new Err.BadRequestError(
        errMessage[0].path + " " + errMessage[0].message
      );
    }

    const usernameExist = await this.prisma.user.findMany({
      where: {
        OR: [{ username: username }, { email: email }],
      },
    });
    // if username has been used
    if (usernameExist[0])
      throw new Err.BadRequestError("Username or Email has been taken");
    // username not been used create user in database
    const user = await this.prisma.user.create({
      data: {
        username,
        name,
        password: CryptoJS.SHA256(password).toString(),
        email,
        isAdmin: false,
      },
    });

    this._res.json({
      isError: false,
      message: "Register Success",
      data: user.username,
    });
  }

  async login() {
    const body: LoginBodyRequest = this._req.body;

    const { username, password } = body;

    const validating = await this.prisma.user.findUnique({
      where: {
        username: username,
      },
    });

    if (!validating) throw new Err.LoginError();

    if (CryptoJS.SHA256(password).toString() !== validating.password) {
      throw new Err.LoginError();
    } else {
      const token = JWTLib.makeToken({
        userid: validating.userId,
        username: validating.username,
      });
      this._res.json({
        isError: false,
        message: "Login Success",
        data: { id: validating.userId, token: token },
      });
    }
  }
}

export default Auth;
