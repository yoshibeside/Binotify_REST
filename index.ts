import dotenv from "dotenv";

dotenv.config();

import express, { Express } from "express";
import AuthRouter from "./route/user";
import cors from "cors";

const app: Express = express();

app.use(cors());
app.use(express.json());

app.use(AuthRouter)

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
