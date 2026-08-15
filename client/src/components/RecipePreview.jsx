export default function RecipePreview({ recipe, onStart, onBack }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button onClick={onBack} className="focus-ring font-mono text-xs text-char/50 hover:text-char mb-4">
        ← back
      </button>

      <div className="card-notch bg-card border border-line shadow-card p-6">
        <h1 className="font-display font-700 text-3xl text-char leading-tight">{recipe.title}</h1>
        <p className="font-body text-char/70 mt-2">{recipe.description}</p>

        <div className="flex flex-wrap gap-2 mt-4 font-mono text-[11px] uppercase tracking-wide">
          <span className="px-2 py-1 bg-saffron/20 border border-saffron/40 text-char/80">
            {recipe.totalMinutes} min
          </span>
          <span className="px-2 py-1 bg-saffron/20 border border-saffron/40 text-char/80">
            serves {recipe.servings}
          </span>
          <span className="px-2 py-1 bg-saffron/20 border border-saffron/40 text-char/80">
            {recipe.difficulty}
          </span>
        </div>

        <h2 className="font-mono text-xs uppercase tracking-widest text-char/60 mt-6 mb-2">Ingredients</h2>
        <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
          {recipe.ingredients?.map((ing, i) => (
            <li key={i} className="font-body text-sm text-char/85 flex items-baseline gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${ing.have ? "bg-herb" : "bg-tomato"}`}
              />
              <span>
                <span className="font-mono text-char/60">{ing.amount}</span> {ing.name}
              </span>
            </li>
          ))}
        </ul>

        <button
          onClick={onStart}
          className="focus-ring mt-6 w-full font-mono text-sm uppercase tracking-wide px-5 py-3 bg-char text-cream hover:bg-tomato transition-colors"
        >
          Start cooking — step 1 of {recipe.steps?.length}
        </button>
      </div>
    </div>
  );
}
