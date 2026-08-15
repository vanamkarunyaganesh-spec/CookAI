import { useState } from "react";

export default function DishForm({ onSubmit, loading, onBack }) {
  const [title, setTitle] = useState("");
  const [dietary, setDietary] = useState("");
  const [servings, setServings] = useState(2);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), dietary: dietary || undefined, servings });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button onClick={onBack} className="focus-ring font-mono text-xs text-char/50 hover:text-char mb-4">
        ← back
      </button>
      <h1 className="font-display font-600 text-2xl text-char">What do you want to make?</h1>
      <p className="font-body text-sm text-char/70 mt-1">Any dish — as specific or general as you like.</p>

      <form onSubmit={handleSubmit} className="mt-6">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. butter chicken, banana bread, shakshuka…"
          className="w-full font-body text-base px-4 py-3 border border-line bg-card focus-ring"
          autoFocus
        />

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
          disabled={loading || !title.trim()}
          className="focus-ring mt-6 w-full sm:w-auto font-mono text-xs uppercase tracking-wide px-5 py-3 bg-tomato text-cream hover:bg-char transition-colors disabled:opacity-50"
        >
          {loading ? "Writing the recipe…" : "Get the recipe"}
        </button>
      </form>
    </div>
  );
}
