import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const PATHS = [
  {
    who: "Civil engineering students and graduates",
    need: "You need project work you can show an employer.",
    what: "Civil Cheatcamp, 90 days, live",
    to: "/civil-engineering",
    action: "See the Civil Cheatcamp",
  },
  {
    who: "French learners",
    need: "You need French you can use for work, study or life abroad.",
    what: "French Fast Track, 7 months to B2, live",
    to: "/french-b2",
    action: "See the French program",
  },
];

// The one choice the homepage asks for: which of the two are you?
const ProgramPaths = () => (
  <div className="grid md:grid-cols-2 gap-4 md:gap-6 text-left">
    {PATHS.map((p) => (
      <Link
        key={p.to}
        to={p.to}
        className="group flex flex-col bg-background text-foreground border-2 border-black rounded-sm p-5 md:p-7 hover:-translate-y-0.5 transition-transform">
        <span className="font-primary font-bold text-2xl md:text-3xl leading-tight">{p.who}</span>
        <span className="mt-2 font-secondary text-base md:text-lg text-foreground/80">{p.need}</span>
        <span className="mt-1 mb-5 font-secondary text-sm text-muted-foreground">{p.what}</span>
        <span className="mt-auto self-start inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-lg font-semibold font-secondary group-hover:bg-[#d63820] transition-colors">
          {p.action} <ArrowRight className="w-5 h-5" />
        </span>
      </Link>
    ))}
  </div>
);

export default ProgramPaths;
