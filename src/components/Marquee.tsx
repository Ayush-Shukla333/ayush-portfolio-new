import { techStack } from "../data/portfolio";
import { TechIcon } from "./ui";

export default function Marquee() {
  const all = techStack.flatMap((g) => g.items).filter((t) => t.icon);
  const row = [...all, ...all];
  return (
    <div className="marquee relative border-y border-white/[0.06] bg-white/[0.015] py-5">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 sm:px-6">
        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 sm:block">
          Core stack
        </span>
        <div
          className="relative flex-1 overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
          }}
        >
          <div className="animate-marquee flex w-max gap-3">
            {row.map((t, i) => (
              <span
                key={i}
                className="flex shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-zinc-300"
              >
                <TechIcon icon={t.icon} className="h-4 w-4" />
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
