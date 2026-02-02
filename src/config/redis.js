import { createRedisClient, withRedisHelpers } from "@kaushverse/redis-core";

export const redis = createRedisClient({
  url: process.env.REDIS_URL,
});

export const cache = withRedisHelpers(redis);
