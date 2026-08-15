import axios from "axios";

const api = axios.create({ baseURL: "/api" });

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
