import dotenv from "dotenv";
import app from "./app.js";
import { ensureDatabaseSchema } from "./config/initDb.js";

dotenv.config();

const port = Number(process.env.PORT || 5000);

async function startServer() {
  try {
    await ensureDatabaseSchema();
    console.log("BYS Shoes database schema is ready.");
  } catch (error) {
    console.warn("Database init skipped, continuing in demo mode.");
  }

  app.listen(port, () => {
    console.log(`BYS Shoes API running on http://localhost:${port}`);
  });
}

startServer();
