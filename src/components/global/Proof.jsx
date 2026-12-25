import React from "react";
import { PROOF } from "@/config/site";

// Real students and teachers for one program. Shows nothing until PROOF in
// src/config/site.js has real entries, so the page never carries filler.
const Proof = ({ program, title }) => {
  const { people = [], video } = PROOF[program] || {};
  if (!people.length && !video) return null;

  return (
    <section className="px-4 sm:px-6 py-16 md:py-20 bg-background border-b border-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-primary font-bold text-4xl md:text-5xl leading-tight mb-8">{title}</h2>
        {video && (
          <figure className="mb-10">
            <video controls preload="none" playsInline poster={video.poster} src={video.src} className="w-full border border-black rounded-sm bg-black" />
            <figcaption className="mt-2 text-sm text-muted-foreground font-secondary">{video.caption}</figcaption>
          </figure>
        )}
        <div className="grid md:grid-cols-2 gap-6">
          {people.map((p) => (
            <figure key={p.name} className="flex gap-4 border border-black rounded-sm p-5">
              <img src={p.photo} alt={p.name} width="96" height="96" loading="lazy" className="w-24 h-24 shrink-0 object-cover rounded-sm" />
              <div className="font-secondary">
                <blockquote className="text-base">{p.quote}</blockquote>
                <figcaption className="mt-3 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{p.name}</span>, {p.role}
                  {p.link && <> · <a href={p.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">See the work</a></>}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Proof;
