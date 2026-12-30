import { ArrowUpRight, Award, ChevronDown, FileText, GraduationCap, Mail, Phone } from "lucide-react";

import { education, highlights, profile, publications, skills } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { SkillName } from "./extras";
import { btn, CopyEmailButton, Reveal, Section, socials, spot, trackPointer } from "./shared";

export function Research() {
  return (
    <Section id="research" index="04" label="Research & publications" title="Three peer-reviewed IEEE papers.">
      <ol className="space-y-4">
        {publications.map((pub, i) => (
          <li key={pub.title}>
            <article style={spot(i)} className="spotlight-card rounded-xl border bg-surface p-5 sm:p-6">
              <p className="font-mono text-sm text-(--spot)">IEEE {pub.venue}, {pub.year}</p>
              <h3 className="mt-2 text-lg font-semibold">
                <a href={pub.url} target="_blank" rel="noopener noreferrer" className="hover:text-(--spot) hover:underline">{pub.title}</a>
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href={pub.url} target="_blank" rel="noopener noreferrer" className="text-sm break-all text-muted-foreground underline">{pub.url}</a>
                <a href={pub.url} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.secondary)}>View on IEEE Xplore</a>
              </div>
              <details className="group mt-4">
                <summary aria-label={`Abstract: ${pub.title}`} className="flex w-fit cursor-pointer list-none items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:border-(--spot) [&::-webkit-details-marker]:hidden">
                  Abstract
                  <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.7] text-foreground/85">{pub.abstract}</p>
              </details>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" index="02" label="Technical skills" title="The stack I work in.">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.05} className="h-full">
            <div
              style={spot(i)}
              onPointerMove={trackPointer}
              className="spotlight-card h-full rounded-xl border bg-surface p-5 sm:p-6"
            >
              <h3 className="flex items-center gap-2 font-mono text-xs tracking-wider text-foreground uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-(--spot)" />
                {group.group}
                <span className="ml-auto text-muted-foreground">{group.items.length}</span>
              </h3>
              <ul className="relative z-10 mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border bg-background/60 px-2.5 py-1.5 text-sm transition-[color,border-color,background-color,translate] hover:-translate-y-0.5 hover:border-(--spot)/50 hover:bg-(--spot)/10 hover:text-(--spot)"
                  >
                    <SkillName name={item} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const CARD_GRID_CLASS =
  "spotlight-card grid gap-5 rounded-xl border bg-surface p-5 md:grid-cols-[minmax(0,1fr)_28rem] lg:grid-cols-[minmax(0,1fr)_32rem] md:items-center sm:p-6";

export function Education() {
  return (
    <Section id="education" index="05" label="Education & highlights" title="Scholastic highlights">
      {/* Higher Education: Amrita Vishwa Vidyapeetham */}
      <Reveal>
        <div onPointerMove={trackPointer} className={CARD_GRID_CLASS}>
          <div className="flex min-w-0 gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border bg-background/60">
              <GraduationCap className="size-5 text-brand" aria-hidden />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold tracking-tight">{education.school}</h3>
              <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">
                {education.degree}
              </p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{education.dates}</p>
            </div>
          </div>

          <dl
            className={cn(
              "grid gap-4 border-t pt-4 sm:gap-6 md:border-t-0 md:border-l md:pt-0 md:pr-4 md:pl-6",
              education.stats.length > 1 ? "grid-cols-2" : "grid-cols-1",
            )}
          >
            {education.stats.map((stat, i) => (
              <div key={stat.label} style={spot(i)} className="min-w-0">
                <dt className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-mono text-xl leading-tight font-semibold text-(--spot) sm:text-2xl lg:text-3xl lg:whitespace-nowrap">
                  {stat.value}
                </dd>
                {"note" in stat && stat.note && (
                  <dd className="mt-1 text-xs text-muted-foreground">{stat.note}</dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      {/* Earlier Education: Intermediate (CBSE) & High School (ICSE) */}
      <div className="mt-4 flex flex-col gap-4">
        {education.earlier.map((edu, idx) => (
          <Reveal key={edu.degree} delay={(idx + 1) * 0.04}>
            <div onPointerMove={trackPointer} className={CARD_GRID_CLASS}>
              <div className="flex min-w-0 gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border bg-background/60">
                  <GraduationCap className="size-5 text-brand" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-tight">{edu.degree}</h3>
                  <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">
                    {edu.school}
                  </p>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{edu.dates}</p>
                </div>
              </div>

              <dl
                className={cn(
                  "grid gap-4 border-t pt-4 sm:gap-6 md:border-t-0 md:border-l md:pt-0 md:pr-4 md:pl-6",
                  edu.stats.length > 1 ? "grid-cols-2" : "grid-cols-1",
                )}
              >
                {edu.stats.map((stat, i) => (
                  <div key={stat.label} style={spot(i)} className="min-w-0">
                    <dt className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-mono text-xl leading-tight font-semibold text-(--spot) sm:text-2xl lg:text-3xl lg:whitespace-nowrap">
                      {stat.value}
                    </dd>
                    {"note" in stat && stat.note && (
                      <dd className="mt-1 text-xs text-muted-foreground">{stat.note}</dd>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Scholastic Highlights */}
      <ul className="mt-4 flex flex-col gap-3">
        {highlights.map((h, i) => (
          <li key={h.title}>
            <Reveal delay={i * 0.04} className="h-full">
              <div
                style={spot(i)}
                onPointerMove={trackPointer}
                className={cn(
                  "spotlight-card h-full rounded-xl border bg-surface p-5",
                  i === 0 && "border-2 border-brand-4 bg-brand-4/10 p-7",
                )}
              >
                <Award className="size-4 text-(--spot)" aria-hidden />
                <h3
                  className={cn(
                    "mt-3 font-semibold tracking-tight",
                    i === 0 ? "text-3xl text-brand-4" : "text-lg",
                  )}
                >
                  {h.title}
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-foreground/85">{h.detail}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}



export function Contact() {
  const linkRow =
    "group flex items-center justify-between gap-4 bg-surface px-5 py-4 text-sm transition-colors hover:bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

  return (
    <section id="contact" aria-labelledby="contact-title" onPointerMove={trackPointer} className="relative scroll-mt-20 overflow-hidden border-t py-20 sm:py-28">
      <div aria-hidden className="glow-brand pointer-events-none absolute inset-x-0 top-0 h-80" />
      <div aria-hidden className="pointer-glow pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-wider text-brand uppercase">
            <span className="text-muted-foreground">06 /</span> Contact
          </p>
          <h2 id="contact-title" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Looking for a high-ownership backend or applied AI engineer?{" "}
            <span className="text-gradient-brand">Let’s talk.</span>
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className={cn(btn.base, btn.primary)}>
              <Mail className="size-4" aria-hidden />
              {profile.email}
            </a>
            <CopyEmailButton label="Copy" />
            <a href={`tel:${profile.phone.replace(/-/g, "")}`} className={cn(btn.base, btn.secondary)}>
              <Phone className="size-4" aria-hidden />
              {profile.phone}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {socials.map(({ label, href, Icon }, i) => (
              <li key={label} style={spot(i)}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={linkRow}>
                  <span className="flex items-center gap-3">
                    <Icon className="size-4 text-muted-foreground group-hover:text-foreground" />
                    {label}
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--spot,var(--brand))" aria-hidden />
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={linkRow}>
                <span className="flex items-center gap-3">
                  <FileText className="size-4 text-muted-foreground group-hover:text-foreground" aria-hidden />
                  Resume PDF
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-(--spot,var(--brand))" aria-hidden />
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        <p className="font-mono text-xs text-muted-foreground">© 2026 Aniket Mishra • Built with React & Tailwind</p>
      </div>
    </footer>
  );
}
