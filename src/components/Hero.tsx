import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, FileText, Sparkles, MapPin } from "lucide-react";
import { profile, stats } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-30 sm:pb-28">
      {/* backdrop */}
      <div className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{ x: [-30, 30, -30], y: [-20, 20, -20], scale: [1, 1.08, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="h-[460px] w-[460px] rounded-full bg-violet-600/20 blur-[130px]"
        />
        <motion.div
          animate={{ x: [30, -30, 30], y: [20, -20, 20], scale: [1.05, 0.95, 1.05] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 m-auto h-[380px] w-[380px] rounded-full bg-fuchsia-600/15 blur-[120px]"
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        {/* left */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="group inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-white/10 bg-zinc-900/60 px-3.5 py-1.5 font-mono text-xs tracking-wider text-zinc-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-colors hover:border-white/20 hover:bg-zinc-900/80"
          >
            {/* Status Indicator */}
            <span className="inline-flex items-center gap-2 text-zinc-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </span>
              Available for SDE & Backend roles
            </span>

            {/* Subtle Divider */}
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

            {/* Location */}
            <span className="inline-flex items-center gap-1 text-zinc-400 transition-colors group-hover:text-zinc-300">
              <MapPin className="h-3.5 w-3.5 text-zinc-400" />
              New Delhi, India
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Hi, I'm <br className="hidden sm:block" />
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 font-mono text-lg text-zinc-300 sm:text-xl"
          >
            <span className="text-violet-400">&lt;</span> {profile.role}{" "}
            <span className="text-fuchsia-400">/&gt;</span>
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-wrap gap-2">
            {profile.tags.map((t, i) => (
              <span
                key={t}
                className={
                  "rounded-full border px-3 py-1 text-xs font-medium " +
                  ["border-violet-400/30 bg-violet-500/10 text-violet-200", "border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200", "border-cyan-400/30 bg-cyan-500/10 text-cyan-200"][i % 3]
                }
              >
                {t}
              </span>
            ))}
          </motion.div>

          <motion.p variants={item} className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Building scalable, high-performance and user-centric web applications with the MERN stack — and
            weaving AI/ML into products to make them smarter.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Explore Projects
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:brightness-110"
            >
              <FileText className="h-4 w-4" /> View Resume
            </a>
            <div className="ml-1 flex items-center gap-2">
              {[
                { href: profile.github, icon: GithubIcon, label: "GitHub" },
                { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* right — profile card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-violet-500/50 via-transparent to-fuchsia-500/50 opacity-70 blur-[1px]" />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0d15]/90 p-5 backdrop-blur-xl"
          >
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400/70" />
                <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
                <span className="h-2 w-2 rounded-full bg-green-400/70" />
              </span>
              <span>v2026</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0">
                <div className="animate-spin-slow absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#d946ef,#ec4899,#8b5cf6)]" />
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="relative h-full w-full rounded-full border-[3px] border-[#0b0d15] object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold text-white">{profile.name}</h3>
                <p className="text-sm text-zinc-400">{profile.role}</p>
                <p className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-400">
                  B.Tech IT | USICT, GGSIPU
                </p>
              </div>
            </div>

            <p className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 font-mono text-xs leading-relaxed text-zinc-400">
              <span className="text-violet-400">const</span> focus ={" "}
              <span className="text-fuchsia-300">["MERN", "AI/ML"]</span>;
              <br />
              <span className="text-violet-400">while</span> (learning) <span className="text-emerald-300">build</span>();
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5"
                >
                  <div className="text-2xl font-semibold tracking-tight text-white">{s.value}</div>
                  <div className="mt-0.5 text-[11px] text-zinc-500">{s.label}</div>
                </motion.div>
              ))}
            </div>

            <a
              href="#contact"
              className="group mt-4 flex items-center justify-between rounded-xl border border-white/[0.06] bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 px-4 py-3 text-sm text-zinc-200 transition hover:from-violet-500/20 hover:to-fuchsia-500/20"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Sparkles className="h-4 w-4 text-fuchsia-300" /> Open to new opportunities
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
