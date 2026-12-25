import React, { useState } from "react";
import HousePlan from "./HousePlan";

const FINE = {
  kitchen: "The kitchen is fine. It has an opening and a window.",
  living: "The living room is fine. It has the main door and a window.",
  bed1: "Bedroom 1 is fine. It has a door and a window.",
  bed2: "Bedroom 2 is fine. It has a door and a window.",
  passage: "The passage is fine. It opens to the living room and both bedrooms.",
};

// Tap the room with the mistake. The answer draws itself in.
const SpotTheMistake = () => {
  const [marked, setMarked] = useState({});
  const [note, setNote] = useState("Tap the room you think is wrong.");
  const found = marked.bath === "found";
  const pick = (r) => {
    if (found) return;
    if (r.id === "bath") {
      setMarked((m) => ({ ...m, bath: "found" }));
      setNote("");
    } else {
      setMarked((m) => ({ ...m, [r.id]: "ok" }));
      setNote(FINE[r.id]);
    }
  };
  return (
    <div className="grid md:grid-cols-[1fr_1.25fr] gap-6 md:gap-12 items-center">
      <div className="font-secondary">
        <h2 className="font-primary font-bold text-4xl md:text-5xl leading-tight">This 2BHK plan has one mistake. Can you find it?</h2>
        <div aria-live="polite" className="mt-4 min-h-24 text-lg text-foreground/80">
          {found ? (
            <>
              <p className="font-semibold text-foreground"><span className="result-pop">Found it. The bathroom has no door.</span></p>
              <p className="mt-2">On screen, that is one missing line. On site, it is a finished wall that has to be broken.</p>
            </>
          ) : (
            <p>{note}</p>
          )}
        </div>
        {!found && (
          <button type="button" onClick={() => pick({ id: "bath" })} className="mt-2 min-h-11 underline underline-offset-4 cursor-pointer">
            Show me the answer
          </button>
        )}
        <p className="mt-2 text-sm text-muted-foreground">Sample plan drawn for this page. Not student work.</p>
      </div>
      <div className="border border-black rounded-sm p-2 md:p-4 bg-background">
        <HousePlan bathDoor={found} marked={marked} onRoom={pick} title="Floor plan of a two bedroom house. Choose the room with the mistake." />
      </div>
    </div>
  );
};

export default SpotTheMistake;
