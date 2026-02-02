import { rateLimit } from "@kaushverse/redis-core";
import { redis } from "./config/redis.js";
export const rateLimiter = ({ limit = 5, windowSec = 60 } = {}) => {
  return async (req, res, next) => {
    try {
      const ip = req.ip;
      const key = `rate:${ip}`;

      const allowed = await rateLimit(redis, key, limit, windowSec);

      if (!allowed) {
        return res.status(429).json({
          message: "Too many requests 🚫",
        });
      }

      next();
    } catch (err) {
      console.error("Rate limit error:", err);
      // 🔥 fail-open
      next();
    }
  };
};
