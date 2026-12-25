import React, { useRef } from "react";
import VoiceWave from "@/components/pages/french/VoiceWave";
import LevelChecker from "@/components/pages/french/LevelChecker";
import Proof from "@/components/global/Proof";
import LevelLadder from "@/components/interactive/LevelLadder";
import MarkThisFrench from "@/components/interactive/MarkThisFrench";
import FrenchFaq from "@/components/pages/french/FrenchFaq";
import { ArrowDown, MessageCircle, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { FRENCH, FRENCH_PRICE, CURSOR_EFFECTS } from "@/config/site";

// French program page: "B2 French in 7 Months".
// TCF bands below are France Education International's; keep
// FRENCH.factsCheckedOn current.

const waLink = (msg) =>
  `https://wa.me/${FRENCH.whatsappE164}?text=${encodeURIComponent(msg)}`;

const ENQUIRY = `Hi The Cheat School, I'm interested in the ${FRENCH.programName} (B2). Please share the next batch details.`;

const b2Scores = [
  { skill: "Listening", score: "400 to 499", scale: "out of 699" },
  { skill: "Reading", score: "400 to 499", scale: "out of 699" },
  { skill: "Speaking", score: "10 to 13", scale: "out of 20" },
  { skill: "Writing", score: "10 to 13", scale: "out of 20" },
];

const points = [
  {
    title: "Will you know your level before test day?",
    body: "Yes. Listening and reading drills run under time pressure. Speaking and writing are marked on the same 20 point scale the TCF examiners use.",
  },
  {
    title: "What if one skill is weak?",
    body: "One weak skill holds back the other three. We track all four from the first week and put extra time where you are weakest.",
  },
  {
    title: "What happens when you go quiet?",
    body: "Seven months is long enough to miss one class, then another. You get daily practice targets, and a coach follows up.",
  },
];

const FrenchB2 = () => {
  const heroRef = useRef(null);
  return (
    <div className="overflow-x-hidden">
      {/* Hero: who it is for, the promise with its condition, one next step */}
      <section ref={heroRef} className="relative overflow-hidden bg-dark-grey text-foreground pt-32 pb-14 md:pt-44 md:pb-20 px-4 sm:px-6 border-b border-black">
        {CURSOR_EFFECTS && <VoiceWave hostRef={heroRef} />}
        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-[1.5fr_1fr] gap-10 items-end">
          <div>
            <p className="text-lg md:text-xl font-semibold font-secondary mb-4 max-w-xl">
              For people who need French for work, study or life abroad
            </p>
            <h1 className="font-primary font-bold text-6xl md:text-7xl lg:text-8xl leading-[1.08]">
              B2 French in 7 Months
            </h1>
            <p className="mt-4 text-base text-foreground/80 font-secondary max-w-xl">
              That is the plan for students who attend every class and finish the practice each week.
              Your starting level matters, so check it first.
            </p>
            <p className="mt-4 text-lg md:text-xl text-foreground/80 font-secondary max-w-xl">
              Live online classes with a teacher who corrects you as you speak. Join from the UAE, India
              or anywhere.
            </p>
            <button
              type="button"
              onClick={() => document.getElementById("level-checker")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="mt-8 px-7 py-4 bg-primary text-white font-semibold font-secondary rounded-lg hover:bg-[#d63820] transition-colors inline-flex items-center gap-2 cursor-pointer">
              Check How Far You Are <ArrowDown className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-px bg-black border border-black rounded-sm overflow-hidden">
            {[
              ["B2", "upper intermediate"],
              ["4 skills", "taught and marked"],
              ["Live", "classes with a teacher"],
              FRENCH_PRICE ? [FRENCH_PRICE, "full program"] : [FRENCH.nextBatch || "Now", FRENCH.nextBatch ? "next batch" : "enrolling"],
            ].map(([big, small]) => (
              <div key={small} className="bg-background p-4 md:p-5">
                <p className="font-primary text-2xl md:text-3xl font-bold">{big}</p>
                <p className="text-sm text-muted-foreground font-secondary">{small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LevelChecker whatsappE164={FRENCH.whatsappE164} />

      {/* What B2 looks like, one tap at a time */}
      <section id="b2-ladder" className="px-4 sm:px-6 py-16 md:py-24 bg-dark-grey border-b border-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-primary font-bold text-4xl md:text-6xl leading-tight">What does B2 actually look like?</h2>
          <p className="mt-4 mb-8 max-w-2xl font-secondary text-lg text-foreground/80">
            Same person, same opinion, four levels. Tap your way up to B2.
          </p>
          <LevelLadder />
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 font-secondary">
            {b2Scores.map((s) => (
              <div key={s.skill} className="border border-black rounded-sm p-4 bg-background">
                <p className="font-primary text-lg font-bold">{s.skill}</p>
                <p className="font-primary text-2xl text-primary tabular-nums">{s.score}</p>
                <p className="text-sm text-muted-foreground">{s.scale}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground font-secondary">
            B2 on the TCF, the French ministry of education's test.
          </p>
        </div>
      </section>

      <Proof program="french" title="Who teaches you, and who did it before you" />

      <section className="px-4 sm:px-6 py-16 md:py-24 bg-background border-b border-black">
        <div className="max-w-5xl mx-auto"><MarkThisFrench /></div>
      </section>

      <section className="px-4 sm:px-6 py-16 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 md:gap-10">
          {points.map((p) => (
            <div key={p.title} className="border-t-2 border-black pt-5">
              <h2 className="font-primary font-bold text-3xl leading-tight mb-3">{p.title}</h2>
              <p className="font-secondary text-lg text-foreground/80">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Price: the only dark section, so it is the easiest thing to find */}
      <section id="price" className="scroll-mt-28 px-4 sm:px-6 py-16 md:py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-start">
          <div>
            <h2 className="font-primary font-bold text-3xl md:text-4xl">
              {FRENCH_PRICE ? "What does it cost?" : "One package, one goal"}
            </h2>
            {FRENCH_PRICE && (
              <p className="mt-3 font-primary font-bold text-6xl md:text-7xl tabular-nums">{FRENCH_PRICE}</p>
            )}
            <p className="mt-4 font-secondary text-white/80">
              {FRENCH_PRICE
                ? "One package for the full program, paid in full before you start. No tiers and no upsells."
                : "One program, one target: B2 in all four skills. Message us for the fee."}
            </p>
            <p className="mt-4 font-secondary text-white/80">
              Please read this before you pay: the fee is non refundable once you sign your enrolment
              agreement, whatever the reason.{" "}
              <Link to="/refund-policy" className="underline underline-offset-4 hover:text-white">Read the refund policy</Link>
            </p>
          </div>
          <div>
            <ul className="flex flex-col gap-3 font-secondary text-lg">
              {[
                "Live classes with a teacher",
                "Listening, reading, speaking and writing",
                "Speaking and writing marked on the TCF scale",
                "Daily practice targets",
                "A coach who follows up on WhatsApp",
              ].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 shrink-0" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <a
              href={waLink(ENQUIRY)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-primary text-white px-7 py-4 rounded-lg font-semibold font-secondary hover:bg-[#d63820] transition-colors">
              <MessageCircle className="w-5 h-5" /> Ask About the Next Batch
            </a>
            <p className="mt-3 text-sm text-white/70 font-secondary">
              {FRENCH.nextBatch ? `Next batch starts ${FRENCH.nextBatch}.` : "Opens WhatsApp. We check your level first."}
            </p>
          </div>
        </div>
      </section>

      <FrenchFaq />

      {/* Disclaimer */}
      <section className="px-4 sm:px-6 pb-20">
        <p className="max-w-4xl mx-auto text-xs text-muted-foreground font-secondary leading-relaxed">
          The Cheat School is an independent training provider and is not affiliated with France
          Éducation International, which runs the TCF. Score bands are as of {FRENCH.factsCheckedOn} and
          can change, so check them before you book a test. We do not guarantee any test score, level,
          admission, job or visa. The 7 month timeline is our program plan for students who attend every
          class and complete the practice set each week; how long you need depends on your starting
          level and study time.
        </p>
      </section>
    </div>
  );
};

export default FrenchB2;
