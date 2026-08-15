import "dotenv/config";
import express from "express";
import cors from "cors";
import recipesRouter from "./routes/recipes.js";
import cookalongRouter from "./routes/cookalong.js";

const app = express();
const PORT = process.env.PORT || 5000;
const origins = (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",");

app.use(cors({ origin: origins }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/recipes", recipesRouter);
app.use("/api/cookalong", cookalongRouter);

app.listen(PORT, () => {
  console.log(`CookAI server running on http://localhost:${PORT}`);
  if (!process.env.GROQ_API_KEY) {
    console.warn("⚠️  GROQ_API_KEY is not set — recipe generation will fail until you add it to server/.env");
  }
});
