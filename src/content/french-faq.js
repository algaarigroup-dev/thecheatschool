// Questions people ask about the French program, answered directly. Used on the
// French page and as FAQPage structured data, so the wording an AI quotes is
// exactly what the page says.
//
// Keep every answer true. Exam facts come from France Education International,
// which runs the TCF. Recheck them when FRENCH.factsCheckedOn is updated.

import { FRENCH_PRICE } from "../config/site.js";

export const FRENCH_FAQ = [
  {
    q: "Where can I learn French to B2 online?",
    a: "The Cheat School's French Fast Track is a live, instructor led online French program on a 7 month plan to B2. Classes run online, so you can join from the UAE, India or anywhere else. Message us on WhatsApp for a level check and the next batch dates.",
  },
  {
    q: "Can I join from Dubai or the UAE?",
    a: "Yes. The French Fast Track is taught live online, so you can attend from Dubai, Abu Dhabi, Sharjah or anywhere in the UAE on a fixed class schedule, with your speaking and writing marked by a teacher.",
  },
  {
    q: "What is B2 French?",
    a: "B2 is the upper intermediate level on the European scale, which runs from A1 to C2. At B2 you can follow the main points of complex texts, hold a conversation with native speakers and defend an opinion.",
  },
  {
    q: "What TCF score is B2?",
    a: "On the TCF, B2 is 400 to 499 out of 699 in the multiple choice sections, and 10 to 13 out of 20 in speaking and in writing.",
  },
  ...(FRENCH_PRICE
    ? [{
        q: "How much does the French Fast Track cost?",
        a: `The program fee is ${FRENCH_PRICE}, paid in full before you start. There is one package, with no tiers. The fee is non refundable once you sign your enrolment agreement, so ask us everything first.`,
      }]
    : []),
  {
    q: "How long does it take to reach B2 in French?",
    a: "The French Fast Track is a structured 7 month plan for students who attend every class and complete the weekly practice. How long you personally need depends on your starting level and study time, which is why we check your level before you enrol.",
  },
  {
    q: "Do I have to take an exam?",
    a: "No. If you need proof of your level for a school or an employer, ask them which test they accept before you book. We practise with TCF style tasks, so you are used to exam conditions.",
  },
  {
    q: "How long are TCF results valid?",
    a: "TCF results are valid for 2 years.",
  },
];
