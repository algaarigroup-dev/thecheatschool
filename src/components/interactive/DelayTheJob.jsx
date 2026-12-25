import React, { useState } from "react";

// Sample schedule. The kitchen counter has 2 days of float, everything else is critical.
const TASKS = [
  { id: "brick", name: "Brickwork", start: 0, days: 10, critical: true },
  { id: "wire", name: "Wiring", start: 10, days: 5, critical: true },
  { id: "plaster", name: "Plaster", start: 15, days: 6, critical: true },
  { id: "floor", name: "Flooring", start: 21, days: 5, critical: true },
  { id: "counter", name: "Kitchen counter", start: 21, days: 3 },
  { id: "paint", name: "Painting", start: 26, days: 5, critical: true },
];
const SPAN = 33;

const DelayTheJob = () => {
  const [late, setLate] = useState(null);
  const slip = late === "brick" ? 2 : 0;
  const end = 31 + slip;
  return (
    <div className="font-secondary border border-black rounded-sm p-4 md:p-6 bg-background">
      <p className="font-semibold text-lg">Which delay moves the finish date?</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {[["brick", "Brickwork, 2 days late"], ["counter", "Kitchen counter, 2 days late"]].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={late === id} onClick={() => setLate(late === id ? null : id)} className={`min-h-11 px-4 py-2 border border-black rounded-sm cursor-pointer ${late === id ? "bg-black text-white" : "bg-background hover:bg-light-grey"}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-col gap-2" aria-hidden="true">
        {TASKS.map((t) => {
          const isLate = late === t.id;
          const start = t.id === "brick" ? 0 : t.start + slip;
          return (
            <div key={t.id} className="grid grid-cols-[6.5rem_1fr] md:grid-cols-[8.5rem_1fr] items-center gap-3 text-sm">
              <span>{t.name}</span>
              <span className="relative h-6 bg-light-grey">
                <span className={`absolute inset-y-0 transition-all duration-300 motion-reduce:transition-none ${isLate ? "bg-primary" : t.critical ? "bg-black" : "bg-black/40"}`} style={{ left: `${(start / SPAN) * 100}%`, width: `${((t.days + (isLate ? 2 : 0)) / SPAN) * 100}%` }} />
              </span>
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 min-h-12">
        <strong key={end} className={late ? "result-pop" : ""}>Finish: day {end}.</strong>{" "}
        {late === "brick" && "Every task after it waits, so the whole job is 2 days late. That is the critical path."}
        {late === "counter" && "Nothing moves. This task had 2 spare days, called float."}
        {!late && "Pick one and watch the bars."}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">Sample schedule.</p>
    </div>
  );
};

export default DelayTheJob;
