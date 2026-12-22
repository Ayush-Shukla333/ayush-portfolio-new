import { motion } from "framer-motion";
import { BadgeCheck, Code2, Laptop, Medal, Trophy } from "lucide-react";
import { achievements } from "../data/portfolio";
import { SectionHeading, SpotlightCard } from "./ui";

const icons = { trophy: Trophy, code: Code2, medal: Medal, laptop: Laptop };
const tints = [
  "from-amber-400/25 to-orange-500/10 text-amber-300",
  "from-sky-400/25 to-blue-500/10 text-sky-300",
  "from-fuchsia-400/25 to-pink-500/10 text-fuchsia-300",
  "from-emerald-400/25 to-teal-500/10 text-emerald-300",
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        index="05"
        label="Credentials"
        title="My"
        accent="Achievements"
        description="Recognitions and accomplishments."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon];
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="h-full">
                <div className="flex gap-5 p-6">
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br ${tints[i]}`}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      <BadgeCheck className="h-3 w-3 text-emerald-400" /> {a.badge}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-white">{a.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{a.description}</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
