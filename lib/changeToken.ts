import JWTLib from "./jwt";
import { Session } from "../types/request";
import { Request } from "express";

function translatedToken(authorize: Request): Session | void {
  const { authorization } = authorize.headers;
  if (!authorization) {
    return;
  }
  const splitToken = authorization.split(" ")[1];
  const stringtoken = splitToken?.toString();
  const decoded = JWTLib.verify(stringtoken!);
  if (!decoded) {
    return;
  }

  if (decoded) {
    return {
      userid: decoded.userid,
      username: decoded.username,
    };
  }
}

export default { translatedToken };
