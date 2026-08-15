export default function SuggestionsList({ suggestions, onPick, loadingTitle, onBack }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button onClick={onBack} className="focus-ring font-mono text-xs text-char/50 hover:text-char mb-4">
        ← try different ingredients
      </button>
      <h1 className="font-display font-600 text-2xl text-char">Here's what you could make</h1>
      <p className="font-body text-sm text-char/70 mt-1">Ranked by how well it fits what you already have.</p>

      <div className="flex flex-col gap-3 mt-6">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onPick(s.title)}
            disabled={!!loadingTitle}
            className="focus-ring text-left bg-card border border-line shadow-card p-4 hover:border-herb transition-colors disabled:opacity-60"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display font-600 text-lg text-char">{s.title}</h2>
              <span className="shrink-0 font-mono text-xs px-2 py-1 bg-herb/15 text-herb border border-herb/30">
                {s.matchScore}% match
              </span>
            </div>
            <p className="font-body text-sm text-char/70 mt-1">{s.description}</p>

            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 font-mono text-[11px]">
              {s.estimatedMinutes && <span className="text-char/50">~{s.estimatedMinutes} min</span>}
              {s.missingIngredients?.length > 0 ? (
                <span className="text-tomato">Need: {s.missingIngredients.join(", ")}</span>
              ) : (
                <span className="text-herb">You have everything</span>
              )}
            </div>

            {loadingTitle === s.title && (
              <p className="font-mono text-[11px] text-char/50 mt-2">Writing the full recipe…</p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
