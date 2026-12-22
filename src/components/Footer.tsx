import { ArrowUp, Code2, Heart } from "lucide-react";
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-black/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="flex items-center justify-center gap-1.5 text-sm text-zinc-300 sm:justify-start">
            Developed with <Heart className="h-3.5 w-3.5 fill-pink-500 text-pink-500" /> by{" "}
            <span className="font-medium text-white">{profile.name}</span>
          </p>
          <p className="mt-1 text-xs text-zinc-600">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[
            { href: profile.gfg, icon: Code2, label: "GeeksforGeeks" },
            { href: profile.github, icon: GithubIcon, label: "GitHub" },
            { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-zinc-400 transition hover:border-white/25 hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#home"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400 transition hover:text-white"
          >
            Top <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
