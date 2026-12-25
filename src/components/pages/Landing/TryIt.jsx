import React, { useState } from "react";
import { Link } from "react-router-dom";
import HousePlan from "@/components/interactive/HousePlan";
import QuickCheck from "@/components/interactive/QuickCheck";

const TABS = [["civil", "Civil"], ["french", "French"]];

const TILES = {
  q: "How many 600 mm floor tiles does Bedroom 1 need, with 5% extra for breakage?",
  options: ["36", "46", "52"],
  answer: 1,
  why: "15.5 sq m / 0.36 sq m per tile = 43.1. Add 5% and round up: 46.",
};
const DUBAI = {
  q: "You still live in Dubai. How do you say: I have lived in Dubai for two years?",
  options: ["J'ai habité à Dubaï pour deux ans.", "J'habite à Dubaï depuis deux ans."],
  answer: 1,
  why: "It is still true, so French uses the present tense with depuis.",
};

const More = ({ to, children }) => (
  <Link to={to} className="inline-flex items-center min-h-11 font-secondary font-semibold underline underline-offset-4">{children}</Link>
);

// One question from each program, straight after the header. The course pages
// carry a harder one, so nobody sees the same challenge twice.
const TryIt = () => {
  const [tab, setTab] = useState("civil");
  return (
    <section className="px-4 sm:px-6 py-16 md:py-24 bg-background border-b border-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-primary font-bold text-4xl md:text-6xl leading-tight">Can you get this right?</h2>
        <div className="mt-5 mb-8 flex gap-2 font-secondary">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={`min-h-11 px-6 py-2 border border-black rounded-sm font-semibold cursor-pointer ${tab === id ? "bg-black text-white" : "bg-background hover:bg-light-grey"}`}>
              {label}
            </button>
          ))}
        </div>
        <div hidden={tab !== "civil"}>
          <div className="grid md:grid-cols-[1.25fr_1fr] gap-6 md:gap-10 items-center">
            <figure className="border border-black rounded-sm p-2 md:p-4">
              <HousePlan areas title="Sample 2BHK floor plan with room areas. Bedroom 1 is 15.5 square metres." />
              <figcaption className="mt-2 text-sm text-muted-foreground font-secondary">Sample plan drawn for this page.</figcaption>
            </figure>
            <div>
              <QuickCheck quiz={TILES} label="Read the plan, then answer" />
              <More to="/civil-engineering">Try a harder one: find the mistake in the plan</More>
            </div>
          </div>
        </div>
        <div hidden={tab !== "french"}>
          <div className="max-w-2xl">
            <QuickCheck quiz={DUBAI} label="Pick the sentence a teacher would accept" />
            <More to="/french-b2">Try a harder one: find 3 mistakes in a paragraph</More>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TryIt;
