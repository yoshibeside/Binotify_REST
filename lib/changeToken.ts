import JWTLib from "./jwt";
import { Session } from "../types/request";
import { Request } from "express";
import Err from "../types/errorMessage";

function translatedToken(authorize: Request): Session | void {
  const { authorization } = authorize.headers;
  if (!authorization) {
    return;
  }
  const splitToken = authorization.split(" ")[1];
  const stringtoken = splitToken?.toString();
  try {
    const decoded = JWTLib.verify(stringtoken!);

    if (!decoded) {
      return;
    }
    return decoded as Session;
  } catch (error) {
    throw new Err.BadRequestError("Session Expired");
  }
}

export default { translatedToken };
