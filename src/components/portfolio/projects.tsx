import { AnimatePresence, motion, type MotionStyle } from "motion/react";
import { ArrowUpRight, ChevronRight } from "lucide-react";

import { projectFilters, projects, type ProjectFilter } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { GitHubIcon, Reveal, Rich, Section, spot, Tag, trackPointer } from "./shared";

export function Projects({
  filter,
  onFilterChange,
}: {
  filter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
}) {
  const visible = projects.filter((p) => filter === "All" || p.categories.includes(filter));

  return (
    <Section id="projects" index="03" label="Featured projects" title="Systems I've designed and built end to end.">
      <Reveal>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
          {projectFilters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length;
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(f)}
                className={cn(
                  "inline-flex h-8 items-center gap-2 rounded-md border px-3 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "border-brand/50 bg-brand/10 text-foreground"
                    : "bg-surface text-muted-foreground hover:border-input hover:text-foreground",
                )}
              >
                {f}
                <span className={cn("text-[10px]", active ? "text-brand" : "text-muted-foreground/70")}>{count}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.article
              key={p.name}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              style={spot(projects.indexOf(p)) as MotionStyle}
              onPointerMove={trackPointer}
              className="spotlight-card flex flex-col rounded-xl border bg-surface p-5 hover:-translate-y-1 sm:p-6"
            >
              {p.image && <img src={p.image} alt={`${p.name} screenshot`} className="mb-5 aspect-video w-full rounded-lg border object-cover object-top" />}
              <header>
                <p className="font-mono text-[11px] tracking-wider text-(--spot) uppercase">{p.tagline}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{p.name}</h3>
              </header>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                <Rich text={p.description} />
              </p>

              <div className="mt-5 rounded-lg border bg-background/60 p-3">
                <p className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Architecture</p>
                <ol className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-1.5">
                  {p.pipeline.map((step, i) => (
                    <li key={step} className="flex items-center gap-1 font-mono text-[11px] text-foreground">
                      {i > 0 && <ChevronRight className="size-3 text-muted-foreground/60" aria-hidden />}
                      <span className="rounded border bg-surface px-1.5 py-1 leading-none">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <ul className="mt-5 space-y-2">
                {p.highlights.map((h) => (
                  <li key={h} className="relative pl-5 text-sm leading-relaxed text-muted-foreground">
                    <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-muted-foreground/50" />
                    <Rich text={h} />
                  </li>
                ))}
              </ul>

              <ul className="mt-5 mb-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {p.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t pt-4">
                {p.links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name}: ${l.label}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-sm transition-colors hover:text-(--spot) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      i === 0 ? "font-medium text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {i === 0 && <GitHubIcon className="size-4" />}
                    {l.label}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}
