import dotenv from "dotenv";

dotenv.config();

import express, { Express } from "express";
import AuthRouter from "./route/user";
import AdminRouter from "./route/admin";
import UserRouter from "./route/song";
import cors from "cors";
import ErrorHandler from "./middleware/errorHandler";
import PublicRouter from "./route/public";

const app: Express = express();

app.use(cors());
app.use(express.json());

app.use(AuthRouter);
app.use("/admin", AdminRouter);
app.use("/premium", UserRouter);
app.use("/public", PublicRouter);
app.use(
  "/songs",
  express.static("public/songs", {
    etag: false,
  }),
  function (_, res) {
    res.setHeader("Cache-Control", "max-age=0,must-revalidate");
  }
);
app.use(ErrorHandler);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
