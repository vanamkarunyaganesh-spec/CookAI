import axios from "axios";

// In local dev, Vite proxies "/api" to localhost:5000.
// In production, VITE_API_BASE points straight at the deployed backend.
const baseURL = import.meta.env.VITE_API_BASE || "/api";
const api = axios.create({ baseURL });

export async function suggestFromIngredients({ ingredients, dietary, servings }) {
  const { data } = await api.post("/recipes/suggest", { ingredients, dietary, servings });
  return data;
}

export async function generateFullRecipe({ title, availableIngredients, dietary, servings }) {
  const { data } = await api.post("/recipes/full", { title, availableIngredients, dietary, servings });
  return data;
}

export async function askCookAlongHelp({ recipe, stepIndex, issue }) {
  const { data } = await api.post("/cookalong/help", { recipe, stepIndex, issue });
  return data;
}

export default api;
