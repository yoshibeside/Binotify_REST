import { Request, Response } from "express";
import { redisService } from "../service/redis";
import Err from "../types/errorMessage";

async function getArtists(_: Request<{}, {}, any>, res: Response) {
  const cache = redisService();
  if (cache) {
    cache.on("connect", async () => {
      console.log("Redis client connected");
      if (process.env.REDIS_DATA_KEY) {
        const result = await cache.get(process.env.REDIS_DATA_KEY);
        if (result) {
          cache.QUIT();
          res.json({
            isError: false,
            message: "List of Artists Successfully Retrieved",
            data: { artists: JSON.parse(result) },
          });
        } else {
          throw new Err.BadRequestError("Artists not found");
        }
      }
    });
  } else {
    throw new Err.BadRequestError("Redis not connected");
  }
}

export default {
  getArtists,
};
