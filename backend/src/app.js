import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { checkDatabase } from "./config/db.js";
import ordersRouter from "./routes/orders.js";
import productsRouter from "./routes/products.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
  })
);
app.use(express.json());

app.get("/api/health", async (req, res) => {
  try {
    await checkDatabase();

    return res.json({
      status: "ok",
      database: "connected",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.json({
      status: "ok",
      database: "demo-mode",
      timestamp: new Date().toISOString()
    });
  }
});

app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

export default app;
