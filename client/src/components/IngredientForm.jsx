import { useState } from "react";

export default function IngredientForm({ onSubmit, loading, onBack }) {
  const [tags, setTags] = useState([]);
  const [draft, setDraft] = useState("");
  const [dietary, setDietary] = useState("");
  const [servings, setServings] = useState(2);

  function addTag() {
    const v = draft.trim().replace(/,$/, "");
    if (v && !tags.includes(v)) setTags([...tags, v]);
    setDraft("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
    if (e.key === "Backspace" && !draft && tags.length) {
      setTags(tags.slice(0, -1));
    }
  }

  function removeTag(t) {
    setTags(tags.filter((x) => x !== t));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const finalTags = draft.trim() ? [...tags, draft.trim()] : tags;
    if (finalTags.length === 0) return;
    onSubmit({ ingredients: finalTags, dietary: dietary || undefined, servings });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button onClick={onBack} className="focus-ring font-mono text-xs text-char/50 hover:text-char mb-4">
        ← back
      </button>
      <h1 className="font-display font-600 text-2xl text-char">What's in your kitchen?</h1>
      <p className="font-body text-sm text-char/70 mt-1">
        Add ingredients one at a time — press Enter or comma after each.
      </p>

      <form onSubmit={handleSubmit} className="mt-6">
        <div className="border border-line bg-card p-3 flex flex-wrap gap-2 min-h-[52px] focus-within:border-herb">
          {tags.map((t) => (
            <span
              key={t}
              className="font-mono text-xs bg-herb/10 text-herb border border-herb/30 px-2 py-1 flex items-center gap-1.5"
            >
              {t}
              <button
                type="button"
                onClick={() => removeTag(t)}
                className="focus-ring hover:text-tomato"
                aria-label={`Remove ${t}`}
              >
                ×
              </button>
            </span>
          ))}
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={addTag}
            placeholder={tags.length ? "" : "e.g. eggs, spinach, feta, rice…"}
            className="flex-1 min-w-[140px] font-body text-sm bg-transparent outline-none py-1"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-wide text-char/60">Servings</span>
            <input
              type="number"
              min={1}
              max={12}
              value={servings}
              onChange={(e) => setServings(Number(e.target.value))}
              className="w-full mt-1 font-body text-sm px-3 py-2 border border-line bg-card focus-ring"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-wide text-char/60">
              Dietary needs (optional)
            </span>
            <input
              type="text"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              placeholder="vegan, gluten-free…"
              className="w-full mt-1 font-body text-sm px-3 py-2 border border-line bg-card focus-ring"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || (tags.length === 0 && !draft.trim())}
          className="focus-ring mt-6 w-full sm:w-auto font-mono text-xs uppercase tracking-wide px-5 py-3 bg-herb text-cream hover:bg-char transition-colors disabled:opacity-50"
        >
          {loading ? "Thinking of dishes…" : "Show me what I can make"}
        </button>
      </form>
    </div>
  );
}
