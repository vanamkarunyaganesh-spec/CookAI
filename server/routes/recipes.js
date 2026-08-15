import { Router } from "express";
import { askAIForJSON } from "../services/groq.js";

const router = Router();

function handleAIError(err, res) {
  if (err.code === "NO_API_KEY") {
    return res.status(500).json({ error: "Server is missing GROQ_API_KEY. Add it to server/.env." });
  }
  console.error("AI call failed:", err.message);
  return res.status(502).json({ error: "The AI chef is having a moment — please try again." });
}

// POST /api/recipes/suggest
// body: { ingredients: string[], dietary?: string, servings?: number }
// Returns ranked dish ideas that fit what the user already has.
router.post("/suggest", async (req, res) => {
  const { ingredients = [], dietary, servings = 2 } = req.body || {};
  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    return res.status(400).json({ error: "Provide at least one ingredient." });
  }

  const prompt = `I have these ingredients at home: ${ingredients.join(", ")}.
${dietary ? `Dietary requirement: ${dietary}.` : ""}
I'm cooking for ${servings} people.

Suggest 5 real dishes I could realistically make. Prefer dishes that use mostly what I already have, but a dish needing 1-2 common extra items (salt, oil, a spice) is fine.

Return a JSON object shaped exactly like:
{
  "suggestions": [
    {
      "title": "string",
      "description": "one appetizing sentence, no more",
      "matchScore": number from 0-100 (how well it fits what I have),
      "haveIngredients": ["ingredients from my list this dish uses"],
      "missingIngredients": ["ingredients I'd need to get, empty array if none"],
      "estimatedMinutes": number
    }
  ]
}
Include exactly 5 suggestions, ordered by matchScore descending.`;

  try {
    const { suggestions } = await askAIForJSON(prompt, { maxTokens: 1200 });
    res.json({ suggestions });
  } catch (err) {
    handleAIError(err, res);
  }
});

// POST /api/recipes/full
// body: { title, availableIngredients?: string[], dietary?: string, servings?: number }
// Generates a complete, structured recipe ready for cook-along mode.
router.post("/full", async (req, res) => {
  const { title, availableIngredients = [], dietary, servings = 2 } = req.body || {};
  if (!title) return res.status(400).json({ error: "title is required" });

  const prompt = `Write a complete, reliable recipe for: "${title}".
Serves ${servings}.
${dietary ? `Must fit this dietary requirement: ${dietary}.` : ""}
${availableIngredients.length ? `The cook already has: ${availableIngredients.join(", ")} — mark which recipe ingredients match these.` : ""}

Return JSON shaped exactly like:
{
  "title": "string",
  "description": "1-2 sentences, appetizing, plain language",
  "servings": number,
  "totalMinutes": number,
  "difficulty": "easy" | "medium" | "hard",
  "ingredients": [
    { "name": "string", "amount": "string (e.g. '2 cups', '1 tsp')", "have": boolean }
  ],
  "steps": [
    {
      "title": "short 2-5 word step name, e.g. 'Sear the chicken'",
      "instruction": "one clear, specific paragraph explaining exactly what to do in this step, written for a beginner, plain everyday language, no jargon",
      "minutes": number or null,
      "tip": "one short helpful tip or common mistake to avoid for this step, or null"
    }
  ]
}
Break the method into 6-10 small steps — one clear action per step, not big paragraphs. This will be shown to the cook ONE STEP AT A TIME, so each step must stand alone and make sense on its own.`;

  try {
    const recipe = await askAIForJSON(prompt, { maxTokens: 2200 });
    res.json({ recipe });
  } catch (err) {
    handleAIError(err, res);
  }
});

export default router;
