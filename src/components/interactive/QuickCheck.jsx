import React, { useState } from "react";

// One question the reader answers before reading on.
const QuickCheck = ({ quiz, label = "Before you read, try this" }) => {
  const [picked, setPicked] = useState(null);
  if (!quiz) return null;
  const done = picked !== null;
  const right = picked === quiz.answer;
  return (
    <div className="not-prose mb-10 border-2 border-black rounded-sm p-5 md:p-6 bg-dark-grey font-secondary">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 mb-4 font-primary font-bold text-2xl leading-snug">{quiz.q}</p>
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
        {quiz.options.map((o, i) => (
          <button
            key={o}
            type="button"
            disabled={done}
            onClick={() => setPicked(i)}
            className={`min-h-11 px-4 py-2 text-left text-base border border-black rounded-sm ${
              done && i === quiz.answer ? "bg-black text-white font-semibold" : done && i === picked ? "bg-background line-through" : "bg-background"
            } ${done ? "" : "cursor-pointer hover:bg-light-grey"}`}>
            {o}
          </button>
        ))}
      </div>
      <p aria-live="polite" className={done ? "mt-4 text-base" : "sr-only"}>
        {done && <><strong className="result-pop">{right ? "Correct." : "Not this time."}</strong> {quiz.why}</>}
      </p>
    </div>
  );
};

export default QuickCheck;
