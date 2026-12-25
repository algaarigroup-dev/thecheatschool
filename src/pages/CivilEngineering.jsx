import React from "react";
import CourseOverview from "@/components/pages/civil/CourseOverview";
import SpotTheMistake from "@/components/interactive/SpotTheMistake";
import CivilPlan from "@/components/pages/civil/CivilPlan";
import SkillsMastered from "@/components/pages/civil/SkillsMastered";
import Proof from "@/components/global/Proof";
import ApplyButton from "@/components/pages/civil/ApplyButton";
import { CIVIL_PRICE } from "@/config/site";

const CivilEngineering = () => (
  <div className="overflow-x-hidden">
    <CourseOverview />
    <section className="px-4 sm:px-6 py-16 md:py-24 bg-background border-b border-black">
      <div className="max-w-5xl mx-auto"><SpotTheMistake /></div>
    </section>
    <Proof program="civil" title="What students actually built" />
    <CivilPlan />
    <SkillsMastered />
    <section className="px-4 sm:px-6 py-16 md:py-24 bg-black text-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-primary font-bold text-4xl md:text-6xl leading-tight">What will you show at your next interview?</h2>
        <p className="mt-4 mb-8 max-w-2xl font-secondary text-lg text-white/80">
          Fill in one form and we will send you the next batch details.
          {CIVIL_PRICE && ` The program fee is ${CIVIL_PRICE}.`}
        </p>
        <ApplyButton />
      </div>
    </section>
  </div>
);

export default CivilEngineering;
