import * as redis from "redis";

const redisClient = redis.createClient({
  password: process.env.REDIS_PASSWORD!,
  url: process.env.REDIS_URL!,
});
redisClient.connect();

export default redisClient;
