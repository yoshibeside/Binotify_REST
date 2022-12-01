import * as redis from "redis";

const redisClient = redis.createClient({
  password: process.env.REDIS_PASSWORD!,
});
redisClient.connect();

export default redisClient;
