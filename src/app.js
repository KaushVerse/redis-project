import express from "express";
import "dotenv/config";
import "./config/redis.js";
import { rateLimiter } from "./rateLimiter.js";
import routes from "./routes/routes.js";

const app = express();

app.use(express.json());
app.use(rateLimiter({ limit: 5, windowSec: 60 }));
app.use("/users", routes);

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
