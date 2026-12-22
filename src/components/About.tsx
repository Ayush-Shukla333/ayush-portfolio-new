import { FileText } from "lucide-react";
import { Fragment } from "react";
import { bio, profile } from "../data/portfolio";
import { Reveal, SectionHeading } from "./ui";

function renderBold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="font-semibold text-white">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading index="01" label="About" title="Crafting products with" accent="curiosity & code." />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          {bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="relative rounded-2xl border border-white/[0.08] bg-[#0d0f17]/70 p-6 pl-7 text-base leading-relaxed text-zinc-400 sm:text-[17px]">
                <span className="absolute left-0 top-6 h-10 w-[3px] rounded-r-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
                {renderBold(p)}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <div className="sticky top-28 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-violet-500/10 to-transparent p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-violet-300/80">Currently</p>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              {["Building with the MERN stack", "Experimenting with AI / ML", "Solving DSA problems on LeetCode & GfG"].map(
                (t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400" />
                    {t}
                  </li>
                ),
              )}
            </ul>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:brightness-110"
            >
              <FileText className="h-4 w-4" /> View Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
