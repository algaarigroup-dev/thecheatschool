import React from "react";
import {
  Cpu,
  DraftingCompass,
  Building,
  Calculator,
  Calendar,
  User, Plus } from "lucide-react";

const SkillsMastered = () => {
  const skills = [
  {
    category: "Design & Drafting",
    icon: DraftingCompass,
    skills: [
    "AutoCAD Basics & Advanced",
    "Revit Modeling",
    "2BHK Floor Plans",
    "Sections & Elevations",
    "Layers & Annotations"]

  },
  {
    category: "Project Management",
    icon: Calendar,
    skills: [
    "MS Project and Primavera",
    "Gantt Charts",
    "Critical Path Method",
    "Resource Allocation",
    "Manpower Planning"]

  },
  {
    category: "Quantity Surveying",
    icon: Calculator,
    skills: [
    "BOQ Estimation",
    "Material Takeoff",
    "Costing",
    "2BHK Project Estimation",
    "Professional Reporting"]

  },
  {
    category: "AI in Civil Engineering",
    icon: Cpu,
    skills: [
    "Generative Design",
    "AI Automation",
    "Predictive Scheduling",
    "Computer Vision Safety",
    "Clash Detection"]

  },
  {
    category: "Structural Basics",
    icon: Building,
    skills: [
    "RCC Design",
    "Load Distribution",
    "Structural Elements",
    "Construction Materials",
    "Building Codes"]

  },
  {
    category: "Professional Development",
    icon: User,
    skills: [
    "Communication Skills",
    "Presentation Skills",
    "LinkedIn Profile",
    "CV Refinement",
    "Interview Preparation"]

  }];


  return (
    <section className="px-4 sm:px-6 py-16 md:py-24 bg-dark-grey border-t border-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-primary font-bold text-4xl md:text-6xl leading-tight">What will you learn?</h2>
        <p className="mt-4 mb-10 max-w-2xl text-lg text-foreground/80 font-secondary">
          Communication is part of every week too: mock client meetings, teamwork exercises and 1:1 coaching.
        </p>
        <div className="border-t border-black">
          {skills.map((c, i) => (
            <details key={c.category} open={i === 0} name="civil-skills" className="group border-b border-black">
              <summary className="flex items-center gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <c.icon className="w-6 h-6 shrink-0" aria-hidden="true" />
                <h3 className="flex-1 font-primary text-2xl font-bold">{c.category}</h3>
                <Plus className="w-6 h-6 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <ul className="pb-5 pl-10 flex flex-wrap gap-2 font-secondary">
                {c.skills.map((x) => <li key={x} className="bg-background border border-black/30 rounded-sm px-3 py-1.5">{x}</li>)}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsMastered;
