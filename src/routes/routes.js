import express from "express";
import { redis } from "../config/redis.js";

const router = express.Router();

router.get("/users", async (req, res) => {
  const cache = await redis.get("users");

  if (cache) {
    return res.json({
      source: "cache",
      data: JSON.parse(cache),
    });
  }

  // Fake DB call
  const users = [
    { id: 1, name: "Kaushik" },
    { id: 2, name: "Redis Lover 😄" },
  ];

  await redis.setEx("users", 30, JSON.stringify(users));

  res.json({
    source: "db",
    data: users,
  });
});

export default router;
