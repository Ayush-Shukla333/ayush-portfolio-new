
import { motion } from "framer-motion";
import {
  Briefcase,
  ArrowUpRight,
  MapPin,
  Sparkles,
  CalendarDays,
  Code2,
} from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  points: string[];
  type?: string;
  location?: string;
  current?: boolean;
  logo?: string;
  link?: string;
  tech?: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "High Beam Global",
    type: "Web Development Internship",
    role: "Full Stack Developer Intern",
    period: "June 2026 - November 2026",
    location: "Gurugram, India",
    current: false,
    points: [
      "Developed responsive front-end interfaces using PHP, JavaScript, HTML, and CSS, integrating dynamic backend functionality.",
      "Built backend modules using CodeIgniter 3 and MVC architecture, implementing routing, controllers, models, validation, session management, CRUD operations, and MySQL.",
      "Developed full-stack client projects using React.js and Node.js, engineering RESTful APIs for seamless client-server communication."
    ],
    tech: [
      "PHP", "JavaScript", "HTML", "CSS", "CodeIgniter 3",
      "MySQL", "React.js", "Node.js", "REST APIs", "MVC"
    ]
  },
  {
    company: "IBM SkillsBuild Program",
    type: "Training and Internship",
    role: "Front End Developer Intern",
    period: "July 2024 - August 2024",
    location: "Remote, India",
    current: false,
    points: [
      "Completed 35+ industry-aligned modules and earned certification in web development and software deployment.",
      "Implemented automated CI/CD deployments using Vercel and collaborated with a 5-member team to deliver an API-integrated application.",
      "Developed responsive front-end interfaces using HTML, CSS, and JavaScript, integrating RESTful APIs for dynamic content rendering."
    ],
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"]
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative mx-auto max-w-6xl overflow-hidden px-5 py-16 sm:px-6 sm:py-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-40 h-72 w-72 rounded-full bg-violet-600/[0.08] blur-[110px]" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-72 w-72 rounded-full bg-cyan-500/[0.05] blur-[110px]" />

      <SectionHeading
        index="02"
        label="MY JOURNEY"
        title="Experience"
        accent="That Matters"
        description="A collection of professional experiences, projects, and technologies that have shaped my development journey."
      />

      <div className="relative mt-10 space-y-4">
        {experiences.map((exp, i) => (
          <motion.article
            key={exp.company}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="group relative"
          >
            <SpotlightCard>
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0d17]/90 transition-all duration-500 hover:border-violet-400/30">

                {/* Decorative number */}
                <span className="pointer-events-none absolute -right-2 -top-10 select-none text-[130px] font-black leading-none text-white/[0.025] transition-colors duration-500 group-hover:text-violet-400/[0.06]">
                  0{i + 1}
                </span>

                {/* Top gradient line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent opacity-50" />

                <div className="relative grid md:grid-cols-[220px_1fr]">

                  {/* Company information */}
                  <div className="relative border-b border-white/[0.07] bg-gradient-to-br from-violet-500/[0.08] via-transparent to-cyan-500/[0.04] p-5 md:border-b-0 md:border-r">

                    <div className="flex items-center justify-between">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-indigo-500/10 text-violet-300 shadow-lg shadow-violet-950/20 transition-transform duration-500 group-hover:scale-105">
                        {exp.logo ? (
                          <img
                            src={exp.logo}
                            alt={exp.company}
                            className="h-full w-full rounded-xl object-contain p-1.5"
                          />
                        ) : (
                          <Briefcase size={21} strokeWidth={1.6} />
                        )}
                      </div>

                      <span className="font-mono text-[10px] tracking-widest text-zinc-600">
                        / 0{i + 1}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-violet-400">
                        COMPANY
                      </p>

                      <h3 className="mt-1.5 text-lg font-bold tracking-tight text-white">
                        {exp.company}
                      </h3>

                      {exp.type && (
                        <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                          {exp.type}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 space-y-2.5">
                      <div className="flex items-start gap-2 text-[11px] text-zinc-400">
                        <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                        <span>{exp.period}</span>
                      </div>

                      {exp.location && (
                        <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                          {exp.location}
                        </div>
                      )}
                    </div>

                    {exp.current && (
                      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-400">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        Currently Working
                      </div>
                    )}
                  </div>

                  {/* Experience details */}
                  <div className="relative p-5 md:p-6">

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="mb-2 flex items-center gap-2">
                          <span className="h-px w-5 bg-violet-400" />
                          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-violet-400">
                            POSITION
                          </span>
                        </div>

                        <h4 className="text-lg font-bold leading-tight tracking-tight text-white md:text-xl">
                          {exp.role}
                        </h4>
                      </div>

                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Visit company"
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-all hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-300"
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      )}
                    </div>

                    {/* Responsibilities */}
                    <div className="mt-5">
                      <div className="mb-3 flex items-center gap-2">
                        <Sparkles size={13} className="text-cyan-400" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                          KEY CONTRIBUTIONS
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {exp.points.map((point, k) => (
                          <motion.div
                            key={k}
                            initial={{ opacity: 0, x: 8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.35,
                              delay: k * 0.08
                            }}
                            className="group/point flex gap-2.5"
                          >
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400 shadow-[0_0_7px_rgba(139,92,246,0.5)]" />

                            <p className="text-xs leading-[1.7] text-zinc-400 transition-colors group-hover/point:text-zinc-300">
                              {point}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    {exp.tech && exp.tech.length > 0 && (
                      <div className="mt-5 border-t border-white/[0.07] pt-4">
                        <div className="mb-3 flex items-center gap-2">
                          <Code2 size={13} className="text-violet-400" />
                          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                            TECHNOLOGIES & TOOLS
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.tech.map((tech, j) => (
                            <motion.span
                              key={tech}
                              initial={{ opacity: 0, scale: 0.9 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: j * 0.025 }}
                              className="cursor-default rounded-md border border-white/[0.07] bg-white/[0.035] px-2.5 py-1 font-mono text-[10px] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-violet-500/[0.10] hover:text-violet-300"
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.article>
        ))}
      </div>

      {/* Bottom decorative element */}
      <Reveal>
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-violet-500/40" />
          <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-600">
            ALWAYS BUILDING · ALWAYS LEARNING
          </span>
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-violet-500/40" />
        </div>
      </Reveal>
    </section>
  );
}

