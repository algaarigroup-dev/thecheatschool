import React from "react";
import { Plus, Check } from "lucide-react";
import HousePlan from "@/components/interactive/HousePlan";
import DelayTheJob from "@/components/interactive/DelayTheJob";

// What each month looks like, next to what you hand in.
const PlanWithSizes = () => (
  <figure className="border border-black rounded-sm p-2 md:p-4 bg-background">
    <HousePlan dimensions areas title="Sample 2BHK floor plan with room sizes and areas. Total 80 square metres." />
    <figcaption className="mt-2 text-sm text-muted-foreground font-secondary">Sample plan. You draw your own.</figcaption>
  </figure>
);
const PortfolioCover = () => (
  <div className="bg-black text-white rounded-sm p-6 md:p-8 font-secondary">
    <p className="font-primary font-bold text-3xl md:text-4xl">Your name here</p>
    <p className="text-white/70 mb-5">Civil engineering portfolio</p>
    <ul className="flex flex-col gap-3">
      {["2BHK floor plan and Revit model", "BOQ report", "Project schedule", "AI mini project", "Site videos and weekly logs"].map((x) => (
        <li key={x} className="flex gap-3 border-t border-white/25 pt-3"><Check className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" /> {x}</li>
      ))}
    </ul>
  </div>
);

const MONTHS = [
  {
    month: "Month 1",
    title: "You draw it",
    Visual: PlanWithSizes,
    items: [
      ["AutoCAD and Revit project", "A complete 2BHK floor plan with layers, annotations, sections and elevations, plus a Revit model with schedules and families.", "End of week 4"],
      ["Self introduction videos", "You practise introducing yourself and your work on camera.", "Every Wednesday"],
    ],
  },
  {
    month: "Month 2",
    title: "You plan it",
    Visual: DelayTheJob,
    items: [
      ["Progress report", "MS Project, Gantt charts, resource allocation and the Critical Path Method, written up as a report.", "End of week 8"],
      ["AI mini project", "Slides and a demo video showing AI used in a civil engineering workflow.", "End of week 9"],
    ],
  },
  {
    month: "Month 3",
    title: "You prove it",
    Visual: PortfolioCover,
    items: [
      ["Internship documentation", "Weekly logs, site videos and reflections from real project exposure.", "Every Thursday"],
      ["Final portfolio", "Floor plans, BOQ reports, schedules and AI projects in one place.", "Week 13"],
      ["90 day video", "Your whole journey, from first class to final portfolio.", "Week 13"],
    ],
  },
];

// Working details for people who want them. Closed by default.
const DETAILS = [
  {
    q: "What does a normal week look like?",
    rows: [
      ["Sunday to Thursday, 2 to 4 PM IST", "Live classes"],
      ["Daily, 4 to 5 PM IST", "A 1 minute reflection video"],
      ["Sunday by 12 PM", "Your goals for the week"],
      ["Wednesday by 8 PM", "A 2 to 3 minute video on what you learned and built"],
      ["Thursday by 10 PM", "A LinkedIn or X post about your progress"],
      ["Once a week", "Personal feedback from a coach"],
      ["Friday and Saturday", "Off, or catch up if you need it"],
    ],
  },
  {
    q: "What do I post in public?",
    rows: [
      ["2 to 3 times a week", "Learning updates, mini project progress and AI insights on LinkedIn or X"],
      ["Once a month", "One detailed reflection post on LinkedIn"],
      ["Week 13", "Your 90 day video"],
      ["How", "Professional tone, focused on what you learned. Tag The Cheat School and use #Cheatcamp and #CivilEngineerInMaking"],
    ],
  },
  {
    q: "What do I record during the internship month?",
    rows: [
      ["2 a week, by Thursday 10 PM", "Short site videos, 1 to 3 minutes, on what you learned and applied"],
      ["Daily, or 3 to 4 times a week", "Photos of your tasks, uploaded by Thursday 10 PM"],
      ["Weekly, by Thursday 10 PM", "A reflection video on the week"],
    ],
  },
  {
    q: "What do I need to do to earn the certificate?",
    rows: [
      ["Projects", "All technical assignments and mini projects"],
      ["Posts", "Weekly social media updates"],
      ["Videos", "Daily and weekly reflections, plus the final 90 day video"],
      ["Internship", "Documentation and site videos"],
      ["Growth", "Better communication, presentation and professionalism"],
      ["Deadlines", "Everything submitted on time. Miss it and there is no certificate"],
    ],
  },
];

const CivilPlan = () => (
  <>
    <section className="px-4 sm:px-6 py-16 md:py-24 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-primary font-bold text-4xl md:text-6xl leading-tight">What will you have after 90 days?</h2>
        <div className="mt-10 flex flex-col">
          {MONTHS.map((m) => (
            <div key={m.month} className="grid md:grid-cols-2 gap-6 md:gap-12 py-10 border-t border-black items-start">
              <div>
                <p className="font-secondary text-sm text-muted-foreground">{m.month}</p>
                <h3 className="font-primary font-bold text-3xl md:text-4xl mb-5">{m.title}</h3>
                <m.Visual />
              </div>
              <ul className="flex flex-col gap-6 md:pt-16">
                {m.items.map(([name, what, when]) => (
                  <li key={name} className="font-secondary">
                    <p className="font-semibold text-lg">{name}</p>
                    <p className="text-foreground/80">{what}</p>
                    <p className="text-sm text-muted-foreground mt-1">Due: {when[0].toLowerCase() + when.slice(1)}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-6 pb-16 md:pb-24 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-primary font-bold text-3xl md:text-5xl mb-6">How much work is it, really?</h2>
        <div className="border-t border-black">
          {DETAILS.map(({ q, rows }, i) => (
            <details key={q} open={i === 0} className="group border-b border-black">
              <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-primary text-xl md:text-2xl font-bold">{q}</h3>
                <Plus className="w-6 h-6 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <dl className="pb-6 flex flex-col gap-4 font-secondary">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid md:grid-cols-[18rem_1fr] md:gap-6">
                    <dt className="font-semibold">{k}</dt>
                    <dd className="text-foreground/80">{v}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default CivilPlan;
