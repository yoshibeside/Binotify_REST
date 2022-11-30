import * as redis from "redis";

export function redisService() {
  if (process.env.REDIS_PASSWORD) {
    const client = redis.createClient({ password: process.env.REDIS_PASSWORD });
    client.connect();
    return client;
  }
  return;
}
