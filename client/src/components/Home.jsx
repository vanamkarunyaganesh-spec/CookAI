export default function Home({ onPickMode }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="font-display font-600 text-3xl sm:text-4xl text-char leading-tight">
        What are we cooking today?
      </h1>
      <p className="font-body text-char/70 mt-2">
        Two ways in — plus a chef in your pocket once you start cooking.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mt-8">
        <button
          onClick={() => onPickMode("ingredients")}
          className="focus-ring card-notch text-left bg-card border border-line shadow-card p-6 hover:-translate-y-0.5 transition-transform"
        >
          <p className="font-mono text-[11px] uppercase tracking-widest text-herb mb-2">Option 1</p>
          <h2 className="font-display font-600 text-xl text-char">Use what I have</h2>
          <p className="font-body text-sm text-char/70 mt-2">
            List what's in your fridge and pantry — I'll suggest dishes ranked by how well they fit,
            and flag anything you're missing.
          </p>
        </button>

        <button
          onClick={() => onPickMode("dish")}
          className="focus-ring card-notch text-left bg-card border border-line shadow-card p-6 hover:-translate-y-0.5 transition-transform"
        >
          <p className="font-mono text-[11px] uppercase tracking-widest text-tomato mb-2">Option 2</p>
          <h2 className="font-display font-600 text-xl text-char">Make a specific dish</h2>
          <p className="font-body text-sm text-char/70 mt-2">
            Name any dish — I'll write a full recipe, scaled to your servings and dietary needs.
          </p>
        </button>
      </div>

      <div className="mt-6 bg-saffron/15 border border-saffron/40 p-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-char/60 mb-1">Once you start</p>
        <p className="font-body text-sm text-char/80">
          Cook-along mode walks you through the recipe one step at a time — and if you get stuck or
          run out of something mid-step, just ask and I'll help you adapt on the spot.
        </p>
      </div>
    </div>
  );
}
