
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon, Reveal } from "./ui";

const getDisplayHandle = (url?: string) => {
  if (!url) return "";
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
};

const links = [
  {
    label: "LinkedIn",
    handle: getDisplayHandle(profile.linkedin),
    desc: "Let's connect and talk about opportunities.",
    href: profile.linkedin,
    icon: LinkedinIcon,
    number: "01",
    accent: "group-hover:text-blue-400",
  },
  {
    label: "GitHub",
    handle: getDisplayHandle(profile.github),
    desc: "Explore my code, projects and experiments.",
    href: profile.github,
    icon: GithubIcon,
    number: "02",
    accent: "group-hover:text-violet-400",
  },
  {
    label: "GeeksforGeeks",
    handle: getDisplayHandle(profile.gfg),
    desc: "My DSA journey and problem-solving profile.",
    href: profile.gfg,
    icon: Sparkles,
    number: "03",
    accent: "group-hover:text-emerald-400",
  },
  {
    label: "Resume / CV",
    handle: "Ayush_Shukla_Resume.pdf",
    desc: "A closer look at my experience and skills.",
    href: profile.resume,
    icon: Download,
    number: "04",
    accent: "group-hover:text-orange-400",
    download: "Ayush_Shukla_Resume.pdf",
  },
].filter((item) => Boolean(item.href));

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl overflow-hidden px-5 py-24 sm:px-6 sm:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/[0.09] blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-indigo-500/[0.08] blur-[120px]" />

      {/* Header */}
      <Reveal className="relative">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-violet-400" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-violet-300">
            06 / Let's connect
          </span>
        </div>

        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-3 text-sm font-medium tracking-wide text-zinc-500">
              HAVE A PROJECT IN MIND?
            </p>

            <h2 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
              Let's make
              <br />
              something{" "}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
                happen.
              </span>
            </h2>
          </div>

          <motion.div
            animate={{ rotate: [0, 12, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="hidden h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] text-4xl md:flex"
          >
            👋
          </motion.div>
        </div>

        <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
          I'm always excited to connect with people, explore interesting
          ideas, and build products that make a difference.
          Let's start a conversation.
        </p>
      </Reveal>

      {/* Main Contact Panel */}
      <Reveal delay={0.12} className="relative mt-16">
        <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#11121b]">
          {/* Gradient background */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-600/20 blur-[100px] transition-all duration-700 group-hover:bg-violet-500/30" />

          <div className="relative grid lg:grid-cols-[1fr_0.8fr]">
            {/* Email section */}
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-violet-400/20 bg-violet-400/10 text-violet-300">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
                    Drop me a message
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    I'll be happy to hear from you.
                  </p>
                </div>
              </div>

              <p className="mt-10 break-all text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {profile.email}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group/btn inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-violet-100"
                >
                  Let's Talk
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                  />
                </a>

                <button
                  onClick={copy}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-zinc-300 transition hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-white"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "copied" : "copy"}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-2"
                    >
                      {copied ? (
                        <Check size={16} className="text-emerald-400" />
                      ) : (
                        <Copy size={16} />
                      )}
                      {copied ? "Copied!" : "Copy email"}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </div>

            {/* Availability panel */}
            <div className="relative flex flex-col justify-between border-t border-white/[0.08] bg-white/[0.025] p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-xs font-medium text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Open for opportunities
                </span>

                <h3 className="mt-8 text-2xl font-bold text-white">
                  Let's build the
                  <br />
                  next big thing.
                </h3>

                <p className="mt-4 max-w-xs text-sm leading-7 text-zinc-400">
                  Open to Software Engineering, Full Stack Development
                  roles and exciting collaborations.
                </p>
              </div>

              <div className="mt-12 flex items-center gap-3 border-t border-white/[0.08] pt-6">
                <MapPin size={17} className="text-violet-400" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Based in
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    New Delhi, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Social Links */}
      <Reveal delay={0.18}>
        <div className="mb-7 mt-20 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-violet-300">
              Find me online
            </p>
            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Around the web.
            </h3>
          </div>

          <ArrowDownRight className="mb-1 h-6 w-6 text-zinc-500" />
        </div>
      </Reveal>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((item, i) => (
          <Reveal key={item.label} delay={0.06 * i}>
            <motion.a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              {...(item.download ? { download: item.download } : {})}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.25 }}
              className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11121b] p-6 transition-colors duration-300 hover:border-violet-400/30 hover:bg-[#171725]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-600">
                  / {item.number}
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
              </div>

              <div>
                <div className={`mb-5 text-zinc-300 transition-colors ${item.accent}`}>
                  <item.icon className="h-6 w-6" />
                </div>

                <h4 className="text-lg font-bold text-white">
                  {item.label}
                </h4>

                {item.handle && (
                  <p className="mt-1 truncate font-mono text-[10px] text-zinc-500">
                    {item.handle}
                  </p>
                )}

                <p className="mt-3 text-xs leading-6 text-zinc-400">
                  {item.desc}
                </p>
              </div>

              <div className="absolute -bottom-12 -right-12 h-28 w-28 rounded-full bg-violet-500/[0.06] blur-2xl transition-all duration-500 group-hover:bg-violet-500/20" />
            </motion.a>
          </Reveal>
        ))}
      </div>

      {/* Bottom Signature */}
      <Reveal delay={0.2}>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500">
            Have an idea? My inbox is always open.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-violet-300 transition hover:text-white"
          >
            Start a conversation
            <Send size={13} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
