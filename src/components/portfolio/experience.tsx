import { AnimatePresence, motion, useScroll } from "motion/react";
import { ChevronDown, MapPin } from "lucide-react";
import { Fragment, useRef, useState } from "react";

import { experience } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, Rich, Section, spot, Tag, trackPointer } from "./shared";

export function Experience() {
  const [open, setOpen] = useState<boolean[]>(() => experience.map(() => true));
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 65%"] });
  const firstInternship = experience.findIndex((job) => job.kind === "Internship");

  return (
    <Section id="experience" index="01" label="Experience" title="Three years shipping production systems.">
      <ol ref={listRef} className="relative">
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-border" />
        <motion.span
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-linear-to-b from-brand via-brand-2 to-brand-3"
        />
        {experience.map((job, i) => {
          const isOpen = open[i] ?? true;
          const panelId = `role-${i}`;
          return (
            <Fragment key={`${job.company}-${job.role}`}>
              {i === firstInternship && (
                <li className="relative pb-8 pl-8 sm:pl-10">
                  <span aria-hidden className="absolute top-1 left-[3px] size-[9px] rotate-45 border bg-background" />
                  <h3 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">Internships</h3>
                </li>
              )}
              <li style={spot(i)} className="group relative pb-16 pl-8 last:pb-0 sm:pl-10">
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border bg-background transition-[border-color,box-shadow]",
                    isOpen
                      ? "border-(--spot)/70 group-hover:shadow-[0_0_0_4px_color-mix(in_oklab,var(--spot)_18%,transparent)]"
                      : "group-hover:border-input",
                  )}
                >
                  <span className={cn("size-1.5 rounded-full transition-colors", isOpen ? "bg-(--spot)" : "bg-muted-foreground/50")} />
                </span>

                <Reveal>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                    className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-4"
                  >
                    <span
                      className={cn(
                        "grid h-11 shrink-0 place-items-center overflow-hidden rounded-lg border transition-[border-color,translate] group-hover:-translate-y-0.5 group-hover:border-(--spot)/60",
                        job.logo.plate === "light" ? "w-11 bg-logo-plate" : "bg-background px-2.5",
                      )}
                    >
                      <img
                        src={job.logo.src}
                        alt={`${job.company} logo`}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          job.logo.plate === "dark" ? "h-3.5 w-auto sm:h-4" : "size-full",
                          job.logo.plate === "light" && ("inset" in job.logo && job.logo.inset ? "object-contain p-1" : "object-cover"),
                        )}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="text-xl font-bold tracking-tight transition-colors group-hover:text-(--spot) sm:text-2xl">
                          {job.company}
                        </span>
                        <span className="rounded border border-(--spot)/40 bg-(--spot)/10 px-1.5 py-1 font-mono text-[10px] leading-none tracking-wider text-(--spot) uppercase">
                          {job.kind}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground sm:text-base">{job.role}</span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                        <span>{job.dates}</span>
                        {job.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="size-3" aria-hidden />
                            {job.location}
                          </span>
                        )}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden
                      className={cn("mt-1.5 size-4 shrink-0 text-muted-foreground transition-transform duration-300", isOpen && "rotate-180")}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.21, 0.6, 0.35, 1] }}
                        className="overflow-hidden"
                      >
                        {job.metrics.length > 0 && (
                          <dl className="flex flex-wrap gap-2 px-px pt-5 pb-1">
                            {job.metrics.map((m) => (
                              <div
                                key={m.label}
                                onPointerMove={trackPointer}
                                className="spotlight-card rounded-lg border bg-surface px-3.5 py-2.5 hover:-translate-y-0.5"
                              >
                                <dd className="font-mono text-2xl leading-none font-semibold text-(--spot)">{m.value}</dd>
                                <dt className="mt-1.5 text-xs text-muted-foreground">{m.label}</dt>
                              </div>
                            ))}
                          </dl>
                        )}
                        <ul className="mt-4 space-y-3">
                          {job.bullets.map((b) => (
                            <li key={b} className="relative pl-5 text-[15.5px] leading-[1.7] text-foreground/90 sm:text-base">
                              <span aria-hidden className="absolute top-[0.7em] left-0 h-px w-2.5 bg-(--spot)/70" />
                              <Rich text={b} />
                            </li>
                          ))}
                        </ul>
                        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                          {job.tags.map((t) => (
                            <li key={t}>
                              <Tag className="px-3 py-2 font-sans text-[13px] text-foreground">{t}</Tag>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </Section>
  );
}
