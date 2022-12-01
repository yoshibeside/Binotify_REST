import { ErrorRequestHandler, Request, Response, NextFunction } from "express";
import { ZodError, ZodIssue } from "zod";

const ErrorHandler: ErrorRequestHandler = (
  err: any,
  _: Request,
  res: Response,
  next: NextFunction
) => {
  if (res.headersSent) {
    return next(err);
  }
  if (err instanceof ZodError) {
    res.status(400).json({
      isError: true,
      message: err.errors
        .map((err: ZodIssue) => {
          return `${err.path} is ${err.message}`;
        })
        .join(", "),
      data: null,
    });
  } else if (err.httpCode) {
    res.status(err.httpCode).json({
      isError: true,
      message: err.message,
      data: null,
    });
  } else {
    res.status(500).json({
      isError: true,
      message: "Internal Server Error : " + err.message,
      data: null,
    });
  }
};

export default ErrorHandler;
