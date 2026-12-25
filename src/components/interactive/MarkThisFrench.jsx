import React, { useState } from "react";

// Strings are correct French. Objects are the mistakes to find.
const TEXT = [
  "Je suis allé au marché hier.",
  "J'ai acheté",
  { wrong: "beaucoup des pommes.", right: "beaucoup de pommes.", why: "After beaucoup, use de, not des." },
  { wrong: "Si j'aurais", right: "Si j'avais", why: "Never put the conditional right after si." },
  "plus de temps,",
  "je cuisinerais chaque jour.",
  "Je ne pense pas",
  { wrong: "que c'est difficile,", right: "que ce soit difficile,", why: "Je ne pense pas que takes the subjunctive." },
  "mais je suis très occupé.",
];
const MISTAKES = TEXT.filter((t) => t.wrong);

const MarkThisFrench = () => {
  const [found, setFound] = useState([]);
  const [note, setNote] = useState("");
  const done = found.length === MISTAKES.length;
  const tap = (t) => {
    if (typeof t === "string") return setNote("That part is correct. Try another.");
    if (!found.includes(t.wrong)) setFound((f) => [...f, t.wrong]);
    setNote(t.why);
  };
  return (
    <div className="grid md:grid-cols-[1fr_1.25fr] gap-6 md:gap-12 items-center">
      <div className="font-secondary">
        <h2 className="font-primary font-bold text-4xl md:text-5xl leading-tight">A teacher would stop you 3 times here. Where?</h2>
        <div aria-live="polite" className="mt-4 min-h-20 text-lg text-foreground/80">
          {done ? <p><strong className="result-pop text-foreground">All 3 found.</strong> Spotting them on a page is the easy part. In class, a teacher catches them while you speak.</p> : <p>{note || "Tap the parts that look wrong."}</p>}
        </div>
        {!done && (
          <button type="button" onClick={() => setFound(MISTAKES.map((m) => m.wrong))} className="mt-2 min-h-11 underline underline-offset-4 cursor-pointer">
            Show me the answers
          </button>
        )}
      </div>
      <div className="border-2 border-black rounded-sm p-5 md:p-8 bg-background">
        <p lang="fr" className="font-secondary text-xl md:text-2xl leading-[2]">
          {TEXT.map((t) => {
            const key = t.wrong || t;
            const hit = found.includes(key);
            return (
              <React.Fragment key={key}>
                <span role="button" tabIndex={0} onClick={() => tap(t)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), tap(t))} className={`rounded-sm py-1 cursor-pointer box-decoration-clone underline decoration-dotted decoration-1 underline-offset-8 decoration-black/40 ${hit ? "bg-primary/10 no-underline" : "hover:bg-light-grey"}`}>
                  {hit ? <><s className="text-foreground/50">{t.wrong}</s> <strong className="text-primary">{t.right}</strong></> : key}
                </span>{" "}
              </React.Fragment>
            );
          })}
        </p>
        <p className="mt-4 pt-4 border-t border-black/15 font-secondary text-base tabular-nums">
          <strong key={found.length} className={found.length ? "result-pop" : ""}>{found.length} of 3</strong> found
        </p>
        {done && (
          <ul className="mt-3 font-secondary text-base text-foreground/80 space-y-1">
            {MISTAKES.map((m) => <li key={m.wrong}><strong lang="fr">{m.right.replace(/[.,]$/, "")}:</strong> {m.why}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MarkThisFrench;
