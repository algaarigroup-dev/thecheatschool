import React, { useState } from "react";

const STEPS = [
  { level: "A1", fr: "J'aime travailler à la maison.", en: "I like working at home.", can: "You can say it." },
  { level: "A2", fr: "J'aime travailler à la maison parce que c'est calme.", en: "I like working at home because it is quiet.", can: "You can give a reason." },
  { level: "B1", fr: "Je préfère travailler à la maison, parce que je perds moins de temps dans les transports.", en: "I prefer working at home, because I lose less time commuting.", can: "You can explain it from your own life." },
  { level: "B2", fr: "Même si le bureau facilite les échanges, je préfère travailler chez moi, car j'y suis plus efficace.", en: "Even though the office makes it easier to talk, I prefer working from home, because I get more done there.", can: "You can weigh the other side and still make your case." },
];

// The same opinion at four levels, so the visitor sees what B2 looks like.
const LevelLadder = () => {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <div className="border-2 border-black rounded-sm bg-background font-secondary">
      <div className="grid grid-cols-4 border-b-2 border-black" role="group" aria-label="French level">
        {STEPS.map((x, n) => (
          <button key={x.level} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-14 font-primary font-bold text-2xl md:text-3xl cursor-pointer border-r last:border-r-0 border-black ${n === i ? "bg-black text-white" : "hover:bg-light-grey"}`}>
            {x.level}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="p-5 md:p-8 min-h-72 md:min-h-60 flex flex-col">
        <p lang="fr" className="font-primary font-bold text-2xl md:text-4xl leading-snug">{s.fr}</p>
        <p className="mt-3 text-muted-foreground">{s.en}</p>
        <p className="mt-4 text-lg">{s.can}</p>
        {i < STEPS.length - 1 && (
          <button type="button" onClick={() => setI(i + 1)} className="mt-auto pt-4 self-start min-h-11 font-semibold underline underline-offset-4 cursor-pointer">
            See it at {STEPS[i + 1].level}
          </button>
        )}
      </div>
    </div>
  );
};

export default LevelLadder;
