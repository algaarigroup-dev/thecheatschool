import React, { useMemo, useState } from "react";
import { MessageCircle, Check, X } from "lucide-react";

// Interactive TCF score -> level (A1 to C2) checker.
// Bands from the official TCF level grid. Each band is [minimum score, level], highest first.
const LEVELS = ["Below A1", "A1", "A2", "B1", "B2", "C1", "C2"];
const QCM = [[600, 6], [500, 5], [400, 4], [300, 3], [200, 2], [101, 1]];
const OUT_OF_20 = [[18, 6], [14, 5], [10, 4], [6, 3], [2, 2], [1, 1]];
const SKILLS = [
  { key: "listening", label: "Listening", fr: "Compréhension orale", max: 699, step: 1, bands: QCM },
  { key: "reading", label: "Reading", fr: "Compréhension écrite", max: 699, step: 1, bands: QCM },
  { key: "speaking", label: "Speaking", fr: "Expression orale", max: 20, step: 1, bands: OUT_OF_20 },
  { key: "writing", label: "Writing", fr: "Expression écrite", max: 20, step: 1, bands: OUT_OF_20 },
];

const TARGET = 4; // B2
const levelFor = (skill, score) => {
  for (const [min, level] of skill.bands) if (score >= min) return level;
  return 0;
};
const minFor = (skill, level) => skill.bands.find(([, l]) => l === level)[0];

// Starting points for people who have never taken the test.
const STARTS = ["I am a complete beginner", "I know some French", "I studied French but never took a test"];

// Example scores so the tool shows a realistic result before anyone touches it.
const EXAMPLE = { listening: 430, reading: 385, speaking: 9, writing: 11 };

const LevelChecker = ({ whatsappE164 }) => {
  const [scores, setScores] = useState(EXAMPLE);
  const [hasScores, setHasScores] = useState(true);
  const [start, setStart] = useState(STARTS[0]);
  const [touched, setTouched] = useState(false);

  const results = useMemo(
    () =>
      SKILLS.map((s) => {
        const level = levelFor(s, scores[s.key]);
        const gap = level >= TARGET ? 0 : minFor(s, TARGET) - scores[s.key];
        return { ...s, score: scores[s.key], level, gap };
      }),
    [scores]
  );

  const passed = results.filter((r) => r.level >= TARGET).length;
  const allPassed = passed === 4;
  const short = results.filter((r) => r.gap > 0);

  const set = (key, raw, max) => {
    const n = Math.max(0, Math.min(max, Math.round(Number(raw) || 0)));
    setScores((s) => ({ ...s, [key]: n }));
    setTouched(true);
  };

  const message = [
    "Hi The Cheat School, I checked my TCF scores on your site:",
    ...results.map((r) => `${r.label}: ${r.score} (${LEVELS[r.level]})`),
    allPassed
      ? "I'm at B2 or higher in all four skills. I'd like help keeping it or going higher."
      : `I want to reach B2 in ${short.map((r) => r.label.toLowerCase()).join(", ")}. Can you help?`,
  ].join("\n");

  return (
    <section id="level-checker" className="scroll-mt-32 px-4 sm:px-6 py-14 md:py-20 bg-background border-b border-black">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm tracking-[0.3em] uppercase text-foreground/60 font-secondary mb-3">Free check</p>
        <h2 className="font-primary font-bold text-4xl md:text-5xl leading-tight">
          How far are you from B2?
        </h2>
        <div className="mt-5 inline-grid grid-cols-2 gap-2 text-sm md:text-base font-secondary font-semibold">
          {[
            [true, "I have test scores"],
            [false, "I have no scores yet"],
          ].map(([val, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={hasScores === val}
              onClick={() => setHasScores(val)}
              className={`px-4 py-3 rounded-sm border border-black cursor-pointer transition-colors ${hasScores === val ? "bg-black text-white" : "bg-background hover:bg-light-grey"}`}>
              {label}
            </button>
          ))}
        </div>

        {!hasScores && (
          <div className="mt-8 max-w-2xl bg-background border-2 border-black rounded-sm p-6 font-secondary">
            <fieldset>
              <legend className="font-primary font-bold text-2xl mb-4">Where are you starting from?</legend>
              <div className="flex flex-col gap-2">
                {STARTS.map((x) => (
                  <label key={x} className={`flex items-center gap-3 border border-black rounded-sm px-4 py-3 cursor-pointer ${start === x ? "bg-light-grey font-semibold" : "bg-background"}`}>
                    <input type="radio" name="french-start" checked={start === x} onChange={() => setStart(x)} className="accent-black w-4 h-4" />
                    {x}
                  </label>
                ))}
              </div>
            </fieldset>
            <a
              href={`https://wa.me/${whatsappE164}?text=${encodeURIComponent(`Hi The Cheat School, I want to reach B2 in French. ${start}. Can you check my level and tell me what my plan would look like?`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#d63820] transition-colors">
              <MessageCircle className="w-5 h-5" /> Ask for a level check
            </a>
            <p className="mt-2 text-xs text-muted-foreground">Opens WhatsApp with your answer filled in.</p>
          </div>
        )}

        {hasScores && <>
        <p className="mt-5 text-base md:text-lg text-foreground/80 font-secondary max-w-2xl">
          Move the sliders to your TCF or mock test scores.
          {!touched && <span className="text-muted-foreground"> The scores shown are an example.</span>}
        </p>

        <div className="mt-8 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-start">
          {/* Inputs */}
          <div className="flex flex-col gap-4">
            {results.map((r) => {
              const pct = (r.score / r.max) * 100;
              const targetPct = (minFor(r, TARGET) / r.max) * 100;
              const ok = r.level >= TARGET;
              return (
                <div key={r.key} className="bg-background border border-black rounded-sm p-4 md:p-5">
                  <div className="flex items-baseline justify-between gap-3 flex-wrap">
                    <label htmlFor={`tcf-${r.key}`} className="font-primary text-xl font-bold">
                      {r.label} <span className="text-xs font-secondary font-normal text-muted-foreground">{r.fr}</span>
                    </label>
                    <span
                      className={`text-xs font-secondary font-semibold px-2 py-1 rounded-sm ${ok ? "bg-black text-white" : "bg-primary/10 text-primary"}`}>
                      {LEVELS[r.level]}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-4">
                    <div className="relative flex-1">
                      <input
                        id={`tcf-${r.key}`}
                        type="range"
                        min={0}
                        max={r.max}
                        step={r.step}
                        value={r.score}
                        onChange={(e) => set(r.key, e.target.value, r.max)}
                        className="level-range w-full"
                        style={{ "--fill": `${pct}%` }}
                        aria-describedby={`tcf-${r.key}-note`}
                      />
                      {/* B2 marker */}
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 h-5 w-0.5 bg-black pointer-events-none"
                        style={{ left: `${targetPct}%` }}
                      />
                    </div>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={r.max}
                      value={r.score}
                      onChange={(e) => set(r.key, e.target.value, r.max)}
                      aria-label={`${r.label} score`}
                      className="w-20 border border-black rounded-sm px-2 py-1 text-right font-primary text-lg tabular-nums bg-background"
                    />
                  </div>
                  <p id={`tcf-${r.key}-note`} className="mt-2 text-sm font-secondary text-muted-foreground">
                    {ok
                      ? `At or above the B2 line (${minFor(r, TARGET)}+ out of ${r.max}).`
                      : `${r.gap} ${r.max === 20 ? (r.gap === 1 ? "point" : "points") : "points"} short of B2 (needs ${minFor(r, TARGET)} out of ${r.max}).`}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Result */}
          <div className="lg:sticky lg:top-32 bg-background border-2 border-black rounded-sm p-6 shadow-md" aria-live="polite">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-secondary">Your result</p>
            <p className="mt-2 font-primary font-bold text-5xl tabular-nums">
              <span key={passed} className={touched ? "result-pop" : ""}>{passed}</span><span className="text-foreground/40"> / 4</span>
            </p>
            <p className="mt-2 font-secondary text-sm text-muted-foreground">skills at B2 or higher</p>

            <ul className="mt-4 flex flex-col gap-2 font-secondary text-sm">
              {results.map((r) => (
                <li key={r.key} className="flex items-center gap-2">
                  {r.level >= TARGET
                    ? <Check className="w-4 h-4 text-foreground" />
                    : <X className="w-4 h-4 text-primary" />}
                  <span className="flex-1">{r.label}</span>
                  <span className="tabular-nums text-muted-foreground">{LEVELS[r.level]}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 pt-5 border-t border-black/15 font-secondary text-foreground/80">
              {allPassed
                ? "You are at B2 or higher in all four skills."
                : short.length === 1
                  ? `One skill away. Work on ${short[0].label.toLowerCase()} first.`
                  : `Work on these first: ${short.map((r) => r.label.toLowerCase()).join(", ")}.`}
            </p>

            <a
              href={`https://wa.me/${whatsappE164}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-lg font-semibold font-secondary hover:bg-[#d63820] transition-colors">
              <MessageCircle className="w-5 h-5" />
              {allPassed ? "Send my result to a coach" : "Get a plan for my weak skills"}
            </a>
            <p className="mt-2 text-xs text-muted-foreground font-secondary text-center">
              Opens WhatsApp with your scores filled in.
            </p>
          </div>
        </div>

        <p className="mt-8 text-xs text-muted-foreground font-secondary max-w-3xl">
          Levels use the official TCF score bands. This is an estimate, not an official assessment.
          Mock test scores can differ from the real exam.
        </p>
        </>}
      </div>
    </section>
  );
};

export default LevelChecker;
