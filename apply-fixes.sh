#!/bin/bash
# Run from inside the portfolio-updated folder.
set -e
[ -f src/components/portfolio/hero.tsx ] || { echo "Run this inside your portfolio folder."; exit 1; }
cat > .fixes.patch <<'PATCH_END'
diff --git a/src/components/portfolio/experience.tsx b/src/components/portfolio/experience.tsx
index 9ffde08..4ee1dc0 100644
--- a/src/components/portfolio/experience.tsx
+++ b/src/components/portfolio/experience.tsx
@@ -33,7 +33,7 @@ export function Experience() {
                   <h3 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">Internships</h3>
                 </li>
               )}
-              <li style={spot(i)} className="group relative pb-10 pl-8 last:pb-0 sm:pl-10">
+              <li style={spot(i)} className="group relative pb-16 pl-8 last:pb-0 sm:pl-10">
                 <span
                   aria-hidden
                   className={cn(
diff --git a/src/components/portfolio/extras.tsx b/src/components/portfolio/extras.tsx
index 3357916..5199c99 100644
--- a/src/components/portfolio/extras.tsx
+++ b/src/components/portfolio/extras.tsx
@@ -1,7 +1,7 @@
 import { Lightbulb, Sun } from "lucide-react";
 import { useRef } from "react";
 
-import { education, experience, highlights, profile, projects, publications, skills } from "@/data/portfolio";
+import { profile } from "@/data/portfolio";
 
 export function ThemeToggle() {
   function toggle() {
@@ -56,38 +56,16 @@ export function ResumePreview() {
       <button type="button" onClick={() => ref.current?.showModal()} className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:text-foreground">
         Resume
       </button>
-      <dialog ref={ref} aria-label="Resume preview" className="m-auto max-h-[85dvh] w-[min(52rem,94vw)] overflow-y-auto rounded-xl border bg-white p-6 text-[15px] leading-relaxed whitespace-normal text-zinc-900 backdrop:bg-black/70 sm:p-10">
-        <div className="flex justify-end gap-4">
-          <a className={link} href={profile.resumeDownload}>Download PDF</a>
-          <button type="button" className={link} onClick={() => ref.current?.close()}>Close</button>
-        </div>
-        <h2 className="text-3xl font-bold">{profile.name}</h2>
-        <p>{profile.headline}</p>
-        <p>
-          <a className={link} href={`mailto:${profile.email}`}>{profile.email}</a>, {profile.phone},{" "}
-          <a className={link} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>,{" "}
-          <a className={link} href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
-        </p>
-        <h3 className="mt-6 border-b border-zinc-300 text-lg font-bold">Experience</h3>
-        {experience.map((job) => (
-          <div key={job.company + job.role} className="mt-3">
-            <p className="font-semibold">{job.role}, {job.company} ({job.dates})</p>
-            <ul className="list-disc pl-5">
-              {job.bullets.map((b) => <li key={b}>{b.replaceAll("**", "")}</li>)}
-            </ul>
+      <dialog ref={ref} aria-label="Resume preview" className="m-auto h-[90dvh] max-h-none w-[min(56rem,96vw)] overflow-hidden rounded-xl border bg-surface p-0 text-foreground backdrop:bg-black/70">
+        <div className="flex h-full flex-col">
+          <div className="flex justify-end gap-4 p-3 text-sm">
+            <a className={link} href={profile.resume} target="_blank" rel="noreferrer">Open in Drive</a>
+            <a className={link} href={profile.resumeDownload}>Download PDF</a>
+            <button type="button" className={link} onClick={() => ref.current?.close()}>Close</button>
           </div>
-        ))}
-        <h3 className="mt-6 border-b border-zinc-300 text-lg font-bold">Skills</h3>
-        {skills.map((g) => <p key={g.group}><b>{g.group}:</b> {g.items.join(", ")}</p>)}
-        <h3 className="mt-6 border-b border-zinc-300 text-lg font-bold">Projects</h3>
-        {projects.map((p) => <p key={p.name}><a className={link} href={p.links[0]?.href} target="_blank" rel="noreferrer">{p.name}</a>: {p.tagline}</p>)}
-        <h3 className="mt-6 border-b border-zinc-300 text-lg font-bold">Publications</h3>
-        {publications.map((p) => <p key={p.url}><a className={link} href={p.url} target="_blank" rel="noreferrer">{p.title}</a> ({p.venue}, {p.year})</p>)}
-        <h3 className="mt-6 border-b border-zinc-300 text-lg font-bold">Education</h3>
-        <p>{education.degree}, {education.school} ({education.dates})</p>
-        <ul className="list-disc pl-5">
-          {highlights.map((h) => <li key={h.title}><b>{h.title}:</b> {h.detail}</li>)}
-        </ul>
+          {/* Drive's /preview address can be framed, unlike /view. */}
+          <iframe src={profile.resume.replace(/\/view.*$/, "/preview")} title="Resume PDF" loading="lazy" className="w-full flex-1 bg-white" />
+        </div>
       </dialog>
     </>
   );
diff --git a/src/components/portfolio/hero.tsx b/src/components/portfolio/hero.tsx
index f4dfbae..d2a726e 100644
--- a/src/components/portfolio/hero.tsx
+++ b/src/components/portfolio/hero.tsx
@@ -99,17 +99,17 @@ export function Hero() {
               <span className="animate-status-ping absolute inline-flex size-full rounded-full bg-brand" />
               <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
             </span>
-            <span className="text-base font-semibold tracking-tight sm:text-xl">{statusLead}</span>
-            <span className="rounded-full bg-linear-to-r from-brand to-brand-2 px-3.5 py-1.5 text-base font-extrabold tracking-wide text-brand-foreground uppercase sm:text-lg">
+            <span className="text-sm font-semibold tracking-tight sm:text-base">{statusLead}</span>
+            <span className="rounded-full bg-linear-to-r from-brand to-brand-2 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-brand-foreground uppercase sm:text-sm">
               {statusHighlight}
             </span>
           </p>
         </div>
 
-        <h1 className={cn(rise, "delay-75 mt-7 text-6xl font-bold tracking-tight sm:text-8xl")}>
+        <h1 className={cn(rise, "delay-75 mt-7 text-4xl font-bold tracking-tight sm:text-6xl")}>
           Aniket <span className="text-gradient-brand">Mishra</span>
         </h1>
-        <p className={cn(rise, "delay-150 mt-3 text-xl font-medium tracking-tight text-muted-foreground sm:text-4xl")}>
+        <p className={cn(rise, "delay-150 mt-3 text-xl font-medium tracking-tight text-muted-foreground sm:text-2xl")}>
           {profile.headline}
         </p>
         <ul className={cn(rise, "delay-200 mt-5 flex flex-wrap gap-2")} aria-label="Focus areas">
@@ -158,7 +158,7 @@ export function Hero() {
 
         <div className={cn(rise, "delay-500 mt-14")}>
           <h2 className="font-mono text-xs tracking-wider text-muted-foreground uppercase">Impact, and the work behind it</h2>
-          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
+          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
             {proof.map((item, i) => (
               <div
                 key={item.label}
diff --git a/src/components/portfolio/sections.tsx b/src/components/portfolio/sections.tsx
index 1f5556a..7b6fd81 100644
--- a/src/components/portfolio/sections.tsx
+++ b/src/components/portfolio/sections.tsx
@@ -1,4 +1,4 @@
-import { ArrowUpRight, Award, FileText, GraduationCap, Mail, Phone } from "lucide-react";
+import { ArrowUpRight, Award, ChevronDown, FileText, GraduationCap, Mail, Phone } from "lucide-react";
 
 import { education, highlights, profile, publications, skills } from "@/data/portfolio";
 import { cn } from "@/lib/utils";
@@ -21,7 +21,13 @@ export function Research() {
                 <a href={pub.url} target="_blank" rel="noopener noreferrer" className="text-sm break-all text-muted-foreground underline">{pub.url}</a>
                 <a href={pub.url} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.secondary)}>View on IEEE Xplore</a>
               </div>
-              <p className="mt-4 max-w-3xl text-[15.5px] leading-[1.7] text-foreground/85">{pub.abstract}</p>
+              <details className="group mt-4">
+                <summary aria-label={`Abstract: ${pub.title}`} className="flex w-fit cursor-pointer list-none items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:border-(--spot) [&::-webkit-details-marker]:hidden">
+                  Abstract
+                  <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
+                </summary>
+                <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.7] text-foreground/85">{pub.abstract}</p>
+              </details>
             </article>
           </li>
         ))}
PATCH_END
if git apply --check .fixes.patch 2>/dev/null; then git apply .fixes.patch; echo "Code changes applied."
elif git apply --reverse --check .fixes.patch 2>/dev/null; then echo "Code changes were already applied."
else echo "Code changes did not apply. Nothing was changed."; rm .fixes.patch; exit 1; fi
rm .fixes.patch
# Company logos are hosted by Lovable; copy them into public/ so they load locally.
for f in src/assets/logos/*.asset.json; do
  path=$(sed -n 's/.*"url": *"\([^"]*\)".*/\1/p' "$f")
  mkdir -p "public$(dirname "$path")"
  if curl -fsSL "https://aniket-ai-career-atlas.lovable.app$path" -o "public$path" && ! head -c 200 "public$path" | grep -qi '<!doctype html'; then
    echo "Logo saved: $(basename "$path")"
  else
    rm -f "public$path"; echo "Logo FAILED: $(basename "$path")"
  fi
done
