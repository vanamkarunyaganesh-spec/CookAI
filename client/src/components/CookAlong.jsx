import { useState, useEffect, useRef } from "react";
import { askCookAlongHelp } from "../api.js";

function StepTimer({ minutes }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes ? minutes * 60 : 0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    setSecondsLeft(minutes ? minutes * 60 : 0);
    setRunning(false);
    clearInterval(intervalRef.current);
  }, [minutes]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  if (!minutes) return null;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="flex items-center gap-2 mt-3 font-mono text-sm">
      <span className={`px-2 py-1 border ${secondsLeft === 0 ? "border-herb text-herb" : "border-line text-char/70"}`}>
        {secondsLeft === 0 ? "done ✓" : `${mm}:${ss}`}
      </span>
      <button
        onClick={() => setRunning((r) => !r)}
        disabled={secondsLeft === 0}
        className="focus-ring text-xs uppercase tracking-wide px-2 py-1 border border-line hover:border-herb disabled:opacity-40"
      >
        {running ? "pause" : "start timer"}
      </button>
    </div>
  );
}

export default function CookAlong({ recipe, onBack }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [helpOpen, setHelpOpen] = useState(false);
  const [issue, setIssue] = useState("");
  const [helpLog, setHelpLog] = useState([]); // per current step
  const [helpLoading, setHelpLoading] = useState(false);

  const steps = recipe.steps || [];
  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;
  const isFirst = stepIndex === 0;

  function goTo(i) {
    setStepIndex(i);
    setHelpLog([]);
    setHelpOpen(false);
    setIssue("");
  }

  async function submitHelp(e) {
    e.preventDefault();
    if (!issue.trim()) return;
    const question = issue.trim();
    setHelpLog((log) => [...log, { role: "user", text: question }]);
    setIssue("");
    setHelpLoading(true);
    try {
      const { advice } = await askCookAlongHelp({ recipe, stepIndex, issue: question });
      setHelpLog((log) => [...log, { role: "chef", text: advice }]);
    } catch (err) {
      setHelpLog((log) => [
        ...log,
        { role: "chef", text: "Couldn't reach the AI chef just now — try again in a second." },
      ]);
    } finally {
      setHelpLoading(false);
    }
  }

  if (!step) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="focus-ring font-mono text-xs text-char/50 hover:text-char">
          ← end cook-along
        </button>
        <p className="font-mono text-xs text-char/50">
          step {stepIndex + 1} of {steps.length}
        </p>
      </div>

      {/* progress bar */}
      <div className="h-1.5 bg-line w-full mb-6">
        <div
          className="h-full bg-tomato transition-all"
          style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div key={stepIndex} className="step-enter card-notch bg-card border border-line shadow-card p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-tomato mb-2">
          {recipe.title}
        </p>
        <h1 className="font-display font-700 text-2xl text-char leading-snug">{step.title}</h1>
        <p className="font-body text-char/85 mt-3 leading-relaxed">{step.instruction}</p>

        {step.tip && (
          <p className="font-body text-sm text-herb mt-3 border-l-2 border-herb pl-3">💡 {step.tip}</p>
        )}

        <StepTimer minutes={step.minutes} />

        <div className="mt-5 border-t border-line pt-4">
          {!helpOpen ? (
            <button
              onClick={() => setHelpOpen(true)}
              className="focus-ring font-mono text-xs uppercase tracking-wide text-wire text-herb hover:underline"
            >
              Stuck, or missing something? Ask for help →
            </button>
          ) : (
            <div>
              {helpLog.length > 0 && (
                <div className="flex flex-col gap-2 mb-3 max-h-56 overflow-y-auto">
                  {helpLog.map((m, i) => (
                    <div
                      key={i}
                      className={`font-body text-sm px-3 py-2 ${
                        m.role === "user"
                          ? "bg-saffron/15 border border-saffron/30 self-end text-right"
                          : "bg-herb/10 border border-herb/25"
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>
              )}
              <form onSubmit={submitHelp} className="flex gap-2">
                <input
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  placeholder="e.g. I don't have buttermilk / this looks too runny…"
                  className="flex-1 font-body text-sm px-3 py-2 border border-line bg-cream focus-ring"
                  disabled={helpLoading}
                />
                <button
                  type="submit"
                  disabled={helpLoading || !issue.trim()}
                  className="focus-ring font-mono text-xs uppercase tracking-wide px-4 py-2 bg-herb text-cream hover:bg-char transition-colors disabled:opacity-50"
                >
                  {helpLoading ? "…" : "Ask"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 mt-5">
        <button
          onClick={() => goTo(stepIndex - 1)}
          disabled={isFirst}
          className="focus-ring flex-1 font-mono text-xs uppercase tracking-wide px-4 py-3 border border-line text-char/70 hover:border-char disabled:opacity-30"
        >
          ← previous
        </button>
        {!isLast ? (
          <button
            onClick={() => goTo(stepIndex + 1)}
            className="focus-ring flex-1 font-mono text-xs uppercase tracking-wide px-4 py-3 bg-char text-cream hover:bg-tomato transition-colors"
          >
            next step →
          </button>
        ) : (
          <button
            onClick={onBack}
            className="focus-ring flex-1 font-mono text-xs uppercase tracking-wide px-4 py-3 bg-herb text-cream hover:bg-char transition-colors"
          >
            done — enjoy! ✓
          </button>
        )}
      </div>
    </div>
  );
}
