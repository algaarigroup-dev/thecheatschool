import React from "react";
import ApplyButton from "./ApplyButton";
import { CIVIL_PRICE, NEXT_BATCH_DATE } from "@/config/site";

const FACTS = [
  ["90 days", "Sunday to Thursday"],
  ["2 to 4 PM IST", "live class each day"],
  ["Weekly", "feedback from a coach"],
  CIVIL_PRICE ? [CIVIL_PRICE, "full program"] : [NEXT_BATCH_DATE || "Open", NEXT_BATCH_DATE ? "next batch starts" : "for admissions"],
];

const CourseOverview = () => (
  <section className="bg-dark-grey border-b border-black px-4 sm:px-6 pt-32 pb-14 md:pt-44 md:pb-20">
    <div className="max-w-6xl mx-auto grid md:grid-cols-[1.5fr_1fr] gap-10 items-end">
      <div>
        <p className="mb-4 text-lg md:text-xl font-semibold font-secondary">
          Civil Cheatcamp, for civil engineering students and graduates
        </p>
        <h1 className="font-primary font-bold text-5xl md:text-7xl leading-[1.1]">
          90 days of real project work you can show an employer
        </h1>
        <p className="mt-5 mb-8 max-w-xl text-lg md:text-xl text-foreground/80 font-secondary">
          You start from the basics. You finish with floor plans, a quantity report, internship
          records and a portfolio with your name on it.
        </p>
        <ApplyButton />
      </div>
      <div className="grid grid-cols-2 gap-px bg-black border border-black rounded-sm overflow-hidden">
        {FACTS.map(([big, small]) => (
          <div key={small} className="bg-background p-4 md:p-5">
            <p className="font-primary text-2xl md:text-3xl font-bold">{big}</p>
            <p className="text-sm text-muted-foreground font-secondary">{small}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CourseOverview;
