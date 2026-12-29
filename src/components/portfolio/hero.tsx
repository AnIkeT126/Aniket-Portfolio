import { motion } from "motion/react";
import { ArrowUpRight, FileDown } from "lucide-react";
import { useEffect, useState } from "react";

import { profile, proof } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { ResumePreview, ThemeToggle } from "./extras";
import { btn, CopyEmailButton, GitHubIcon, socials, spot, trackPointer } from "./shared";

const nav = ["Experience", "Skills", "Projects", "Research", "Education", "Contact"].map((label) => ({ label, id: label.toLowerCase() }));

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const { id } of nav) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

export function SiteHeader() {
  const active = useActiveSection();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center py-2 justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-2 font-mono text-sm font-medium" aria-label="Aniket Mishra, back to top">
          <span className="grid size-7 place-items-center rounded-md border bg-surface text-xs transition-colors group-hover:border-brand/50 group-hover:text-brand">
            am
          </span>
          <span className="hidden sm:inline">aniket.mishra</span>
        </a>
        <nav aria-label="Sections" className="order-last flex w-full items-center gap-1 overflow-x-auto whitespace-nowrap lg:order-none lg:w-auto">
          {nav.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative rounded-md px-2.5 py-1.5 text-sm transition-colors hover:text-foreground",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-md border border-brand/30 bg-brand/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </a>
            );
          })}
          <ResumePreview />
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

const rise = "animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-700 motion-reduce:animate-none";

export function Hero() {
  const [statusLead = profile.status, statusHighlight = ""] = profile.status.split(" • ");

  return (
    <section id="top" className="relative overflow-hidden" onPointerMove={trackPointer}>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-aurora absolute -top-40 left-[4%] size-[30rem] rounded-full bg-brand/15 blur-3xl" />
        <div className="animate-aurora absolute -top-32 right-[2%] size-[26rem] rounded-full bg-brand-3/15 blur-3xl [animation-delay:-5s] [animation-direction:reverse]" />
        <div className="animate-aurora absolute top-24 left-[38%] size-[22rem] rounded-full bg-brand-2/10 blur-3xl [animation-delay:-9s]" />
      </div>
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24">
        <div className={rise}>
          <p className="inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-brand/40 bg-brand/10 py-2 pr-2 pl-4 shadow-[0_0_40px_-12px_var(--brand)] sm:rounded-full">
            <span className="relative flex size-2.5 shrink-0">
              <span className="animate-status-ping absolute inline-flex size-full rounded-full bg-brand" />
              <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
            </span>
            <span className="text-sm font-semibold tracking-tight sm:text-base">{statusLead}</span>
            <span className="rounded-full bg-linear-to-r from-brand to-brand-2 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-brand-foreground uppercase sm:text-sm">
              {statusHighlight}
            </span>
          </p>
        </div>

        <h1 className={cn(rise, "delay-75 mt-7 text-4xl font-bold tracking-tight sm:text-6xl")}>
          Aniket <span className="text-gradient-brand">Mishra</span>
        </h1>
        <p className={cn(rise, "delay-150 mt-3 text-xl font-medium tracking-tight text-muted-foreground sm:text-2xl")}>
          {profile.headline}
        </p>
        <ul className={cn(rise, "delay-200 mt-5 flex flex-wrap gap-2")} aria-label="Focus areas">
          {profile.focus.map((f, i) => (
            <li
              key={f}
              style={spot(i)}
              className="inline-flex items-center gap-2 rounded-md border bg-surface/80 px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-(--spot)/60"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-(--spot)" />
              {f}
            </li>
          ))}
        </ul>
        <p className={cn(rise, "delay-200 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg")}>
          {profile.subheadline}
        </p>

        <div className={cn(rise, "delay-300 mt-9 flex flex-wrap items-center gap-3")}>
          <a href={profile.resumeDownload} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.primary)}>
            <FileDown className="size-4" aria-hidden />
            Download Resume
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.secondary)}>
            <GitHubIcon className="size-4" />
            View GitHub
          </a>
          <CopyEmailButton />
          <div className="flex items-center gap-1 sm:ml-2">
            {socials.map(({ label, href, Icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                style={spot(i)}
                className="grid size-10 place-items-center rounded-lg text-muted-foreground transition-[color,background-color,translate] hover:-translate-y-0.5 hover:bg-accent hover:text-(--spot) focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className={cn(rise, "delay-500 mt-14")}>
          <h2 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">Impact, and the work behind it</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {proof.map((item, i) => (
              <div
                key={item.label}
                style={spot(i)}
                onPointerMove={trackPointer}
                className="spotlight-card group flex flex-col overflow-hidden rounded-xl border bg-surface/80 p-5 backdrop-blur-sm hover:-translate-y-1"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-(--spot) transition-transform duration-500 group-hover:scale-x-100" />
                <dt className="order-2 mt-1.5 text-sm font-medium">{item.label}</dt>
                <dd className="order-1 font-mono text-4xl font-semibold tracking-tight text-(--spot)">{item.value}</dd>
                <dd className="order-3 mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</dd>
                <dd className="order-4 mt-auto pt-3 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">{item.source}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
