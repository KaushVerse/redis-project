import express from "express";
import "dotenv/config";
import "./config/redis.js";
import { rateLimiter } from "./rateLimiter.js";
import routes from "./routes/routes.js";

const app = express();

app.use(rateLimiter);
app.use("/api", routes);

app.listen(3000, () => {
  console.log("🚀 Server running on 3000");
});
