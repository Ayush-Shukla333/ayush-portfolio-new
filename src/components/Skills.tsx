import { motion } from "framer-motion";
import { techStack } from "../data/portfolio";
import { SectionHeading, SpotlightCard, TechIcon } from "./ui";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-15">
      <SectionHeading
        index="04"
        label="Technical Skills"
        title="My Tech"
        accent="Stack"
        description="Core languages, frameworks, and infrastructure behind my builds. "
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: (gi % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <SpotlightCard className="h-full p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-[15px] font-semibold text-white">{group.title}</h3> 
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {group.items.map((t) => (
                  <motion.div
                    key={t.name}
                    whileHover={{ y: -2, scale: 1.02 }}
                    className="flex w-full cursor-default items-center gap-2 rounded-xl border border-white/10 bg-black px-3 py-2 text-[13px] text-zinc-200 transition-colors hover:border-white/25 hover:bg-zinc-950"
                  >
                    <TechIcon icon={t.icon} className="h-4 w-4 shrink-0" />
                    <span className="truncate">{t.name}</span>
                  </motion.div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
