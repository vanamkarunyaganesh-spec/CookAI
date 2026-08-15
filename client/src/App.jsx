import { useState } from "react";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import IngredientForm from "./components/IngredientForm.jsx";
import DishForm from "./components/DishForm.jsx";
import SuggestionsList from "./components/SuggestionsList.jsx";
import RecipePreview from "./components/RecipePreview.jsx";
import CookAlong from "./components/CookAlong.jsx";
import { suggestFromIngredients, generateFullRecipe } from "./api.js";

// screens: home | ingredients | dish | suggestions | preview | cookalong
export default function App() {
  const [screen, setScreen] = useState("home");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [ingredientCtx, setIngredientCtx] = useState(null); // { ingredients, dietary, servings }
  const [suggestions, setSuggestions] = useState([]);
  const [loadingTitle, setLoadingTitle] = useState(null);
  const [recipe, setRecipe] = useState(null);

  function reset() {
    setScreen("home");
    setError(null);
    setSuggestions([]);
    setRecipe(null);
    setIngredientCtx(null);
  }

  async function handleIngredientSubmit(payload) {
    setLoading(true);
    setError(null);
    setIngredientCtx(payload);
    try {
      const data = await suggestFromIngredients(payload);
      setSuggestions(data.suggestions || []);
      setScreen("suggestions");
    } catch (e) {
      setError(e.response?.data?.error || "Couldn't get suggestions — is the server running?");
    } finally {
      setLoading(false);
    }
  }

  async function handlePickSuggestion(title) {
    setLoadingTitle(title);
    setError(null);
    try {
      const data = await generateFullRecipe({
        title,
        availableIngredients: ingredientCtx?.ingredients || [],
        dietary: ingredientCtx?.dietary,
        servings: ingredientCtx?.servings || 2,
      });
      setRecipe(data.recipe);
      setScreen("preview");
    } catch (e) {
      setError(e.response?.data?.error || "Couldn't write that recipe — try another one.");
    } finally {
      setLoadingTitle(null);
    }
  }

  async function handleDishSubmit(payload) {
    setLoading(true);
    setError(null);
    try {
      const data = await generateFullRecipe(payload);
      setRecipe(data.recipe);
      setScreen("preview");
    } catch (e) {
      setError(e.response?.data?.error || "Couldn't write that recipe — try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header onHome={reset} />

      {error && (
        <div className="max-w-2xl mx-auto px-4 pt-4">
          <div className="border border-tomato bg-tomato/10 text-char font-body text-sm px-4 py-3">
            {error}
          </div>
        </div>
      )}

      {screen === "home" && <Home onPickMode={(m) => setScreen(m)} />}

      {screen === "ingredients" && (
        <IngredientForm onSubmit={handleIngredientSubmit} loading={loading} onBack={reset} />
      )}

      {screen === "dish" && (
        <DishForm onSubmit={handleDishSubmit} loading={loading} onBack={reset} />
      )}

      {screen === "suggestions" && (
        <SuggestionsList
          suggestions={suggestions}
          onPick={handlePickSuggestion}
          loadingTitle={loadingTitle}
          onBack={() => setScreen("ingredients")}
        />
      )}

      {screen === "preview" && recipe && (
        <RecipePreview recipe={recipe} onStart={() => setScreen("cookalong")} onBack={reset} />
      )}

      {screen === "cookalong" && recipe && <CookAlong recipe={recipe} onBack={reset} />}
    </div>
  );
}
