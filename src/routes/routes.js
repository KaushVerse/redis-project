import express from "express";
import { cache } from "../config/redis.js";

const router = express.Router();

const USERS_CACHE_KEY = "users:list";
const USERS_CACHE_TTL = 30; // seconds


router.get("/", async (req, res) => {
  try {
    // 1️⃣ Try cache first
    const cacheUsers = await cache.getValue(USERS_CACHE_KEY);

    if (cacheUsers) {
      return res.status(200).json({
        source: "cache",
        data: JSON.parse(cacheUsers),
      });
    }

    // 2️⃣ Fake DB call
    const users = [
      { id: 1, name: "Kaushik" },
      { id: 2, name: "Redis Lover 😄" },
      { id: 3, name: "Software Engineer" },
      { id: 4, name: "DevOps Engineer" },
    ];

    // 3️⃣ Store in cache (SETEX)
    await cache.setValue(
      USERS_CACHE_KEY,
      JSON.stringify(users),
      USERS_CACHE_TTL,
    );

    // 4️⃣ Send DB response
    return res.status(200).json({
      source: "db",
      data: users,
    });
  } catch (error) {
    console.error("❌ /users error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

export default router;
