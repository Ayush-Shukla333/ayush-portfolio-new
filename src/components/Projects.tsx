import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { projects } from "../data/portfolio";
import { cn } from "../utils/cn";
import { GithubIcon, SectionHeading, SpotlightCard } from "./ui";

const filters = ["All", "Full Stack", "Frontend"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          index="03"
          label="Selected Work"
          title="Featured"
          accent="Projects"
          description="A showcase of craft and code: from end-to-end systems to real-time collaborative platforms and full-stack products. Select any project to inspect its architecture."
        />
        <div className="mb-12 flex w-fit gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors",
                filter === f ? "text-white" : "text-zinc-400 hover:text-white",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="proj-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/40 to-fuchsia-500/40 ring-1 ring-white/15"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.article
              layout
              key={p.title}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col">
                <div className="p-3 pb-0">
                  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-black/40">
                    <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-3 py-2">
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="h-2 w-2 rounded-full bg-white/15" />
                      <span className="ml-2 truncate rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                        {p.demo ? p.demo.replace(/^https?:\/\//, "").replace(/\/$/, "") : "source on github"}
                      </span>
                    </div>
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/80">
                      {p.category}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600">0{projects.indexOf(p) + 1}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        "inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10",
                        !p.demo && "col-span-2",
                      )}
                    >
                      <GithubIcon className="h-4 w-4" /> Code
                    </a>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                      >
                        <ExternalLink className="h-4 w-4" /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
