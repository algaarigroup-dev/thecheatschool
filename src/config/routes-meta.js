import { FRENCH_FAQ } from "../content/french-faq.js";
import { FRENCH } from "./site.js";

// Per route SEO metadata. Used by pages at runtime and by
// scripts/prerender-meta.mjs at build time to write static HTML per route.
export const ROUTES_META = {
  "/": {
    title: "The Cheat School | Live Bootcamps for Engineers and French Learners",
    description:
      "Live online programs with real deliverables: the Civil Cheatcamp, a 90 day civil engineering bootcamp, and the French Fast Track, live classes on a 7 month plan to B2.",
  },
  "/civil-engineering": {
    title: "Civil Cheatcamp | 90 Day Civil Engineering Bootcamp | The Cheat School",
    description:
      "For civil engineering students and graduates: 90 days of live classes and real project work. AutoCAD, Revit, BIM, quantity surveying, project management, AI in construction, and internship documentation.",
  },
  "/ai-engineering": {
    title: "AI Engineering Bootcamp (Coming Soon) | The Cheat School",
    description:
      "Our AI Engineering bootcamp is launching soon. Get notified when admissions open.",
    noindex: true,
  },
  "/french-b2": {
    title: "B2 French in 7 Months | Live Online Classes | The Cheat School",
    description:
      "The French Fast Track: live online French classes on a 7 month plan to B2, with speaking and writing marked by a teacher. Join from the UAE, India or anywhere.",
    keywords: ["B2 French course", "French classes online", "learn French Dubai", "French classes UAE", "TCF preparation", "live French classes"],
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": "https://thecheatschool.in/french-b2#course",
          name: "French Fast Track",
          description:
            "Live, instructor led online French program on a 7 month plan to B2 in listening, reading, speaking and writing.",
          url: "https://thecheatschool.in/french-b2",
          inLanguage: "fr",
          educationalLevel: "B2 (CEFR)",
          teaches: ["French listening", "French reading", "French speaking", "French writing", "TCF exam strategy"],
          timeRequired: "P7M",
          ...(FRENCH.priceAmount && {
            offers: {
              "@type": "Offer",
              category: "Paid",
              price: FRENCH.priceAmount,
              priceCurrency: FRENCH.priceCurrency,
            },
          }),
          provider: {
            "@type": "EducationalOrganization",
            name: "The Cheat School",
            url: "https://thecheatschool.in",
          },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            courseWorkload: "Live instructor led classes on a fixed weekly schedule",
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: FRENCH_FAQ.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
      ],
    },
  },
  "/blogs": {
    title: "Cheat Sheets for Engineering Students & French Learners | The Cheat School",
    description:
      "Free cheat sheets: AutoCAD and Revit shortcuts, BOQ formulas, CPM scheduling, interview questions, resume and LinkedIn checklists, French grammar and TCF exam guides.",
  },
  "/events": {
    title: "Events & Webinars | The Cheat School",
    description: "Industry webinars and live events for engineering students.",
  },
  "/contact-us": {
    title: "Contact & Register | The Cheat School",
    description:
      "Register for the Civil Cheatcamp or the French Fast Track, or reach The Cheat School team in Hyderabad by phone, WhatsApp or email.",
  },
  "/terms": {
    title: "Terms of Service | The Cheat School",
    description: "Terms governing enrolment in The Cheat School programs.",
    legal: true,
  },
  "/privacy": {
    title: "Privacy Policy | The Cheat School",
    description: "How The Cheat School collects and uses your personal information.",
    legal: true,
  },
  "/refund-policy": {
    title: "Refund Policy | The Cheat School",
    description: "The Cheat School refund policy: program fees are non refundable once the enrolment agreement is signed.",
    legal: true,
  },
};
