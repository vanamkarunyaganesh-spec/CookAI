export default function Header({ onHome }) {
  return (
    <header className="border-b border-line bg-cream sticky top-0 z-10">
      <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
        <button onClick={onHome} className="focus-ring flex items-baseline gap-1.5">
          <span className="font-display font-700 text-2xl text-char">CookAI</span>
          <span className="font-mono text-[11px] text-herb">v1</span>
        </button>
        <p className="font-mono text-[11px] uppercase tracking-wide text-char/50 hidden sm:block">
          one step at a time
        </p>
      </div>
    </header>
  );
}
