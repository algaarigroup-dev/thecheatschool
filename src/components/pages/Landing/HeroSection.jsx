import React, { useRef } from "react";
import CadCursor from "./CadCursor";
import ProgramPaths from "./ProgramPaths";
import { CURSOR_EFFECTS } from "@/config/site";

const HeroSection = () => {
  const heroRef = useRef(null);
  return (
    <div ref={heroRef} className="relative bg-dark-grey border-b border-black px-4 sm:px-6 pt-32 pb-14 md:pt-40 md:pb-20">
      {CURSOR_EFFECTS && <CadCursor hostRef={heroRef} />}
      <div className="relative z-10 max-w-5xl mx-auto">
        <h1 className="font-primary font-bold text-5xl sm:text-6xl md:text-8xl leading-[1.08] tracking-tight">
          You know the theory.
          <br />
          Now prove it.
        </h1>
        <p className="mt-5 mb-8 md:mb-10 max-w-2xl font-secondary text-lg md:text-xl text-foreground/80">
          Live online programs with real work, fixed deadlines and a coach who follows up. Which one are you?
        </p>
        <ProgramPaths />
      </div>
    </div>
  );
};

export default HeroSection;
