import { redis } from "./config/redis.js";

export const rateLimiter = async (req, res, next) => {
  const ip = req.ip;
  const key = `rate:${ip}`;

  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, 60);
  }

  if (count > 5) {
    return res.status(429).json({
      message: "Too many requests 🚫",
    });
  }

  next();
};
