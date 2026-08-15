import { Router } from "express";
import { askAI } from "../services/groq.js";

const router = Router();

// POST /api/cookalong/help
// body: { recipe: {title, ingredients, steps}, stepIndex: number, issue: string }
// Live, context-aware help for whatever step the cook is stuck on —
// missing ingredients, timing confusion, "does this look right", etc.
router.post("/help", async (req, res) => {
  const { recipe, stepIndex, issue } = req.body || {};
  if (!recipe || stepIndex == null || !issue) {
    return res.status(400).json({ error: "recipe, stepIndex, and issue are required." });
  }

  const currentStep = recipe.steps?.[stepIndex];
  if (!currentStep) return res.status(400).json({ error: "Invalid stepIndex for this recipe." });

  const prompt = `A home cook is making "${recipe.title}" and is currently on this step:
Step ${stepIndex + 1} — ${currentStep.title}: ${currentStep.instruction}

Full ingredient list: ${(recipe.ingredients || []).map((i) => `${i.amount} ${i.name}`).join(", ")}

They need help with: "${issue}"

Give a short, practical answer (3-5 sentences max). If it's a missing ingredient, suggest a real substitute they likely already have and how it changes the result, if at all. If it's a technique or timing question, give a concrete fix. Be direct and reassuring, plain everyday language, no fluff, no repeating the whole recipe back to them.`;

  try {
    const advice = await askAI(prompt, { maxTokens: 400 });
    res.json({ advice });
  } catch (err) {
    if (err.code === "NO_API_KEY") {
      return res.status(500).json({ error: "Server is missing GROQ_API_KEY. Add it to server/.env." });
    }
    console.error("Cook-along help failed:", err.message);
    res.status(502).json({ error: "Couldn't reach the AI chef right now — try again in a moment." });
  }
});

export default router;
