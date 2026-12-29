import { Lightbulb, Sun } from "lucide-react";
import { useRef } from "react";

import { profile } from "@/data/portfolio";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {
      // Storage can be blocked; the theme still switches for this visit.
    }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between dark and light mode" className="ml-auto grid size-10 place-items-center rounded-lg border bg-surface hover:border-brand">
      <Lightbulb className="hidden size-5 dark:block" aria-hidden />
      <Sun className="size-5 dark:hidden" aria-hidden />
    </button>
  );
}

const icons: Record<string, string> = {
  "C++": "cplusplus", Python: "python", "Java 17": "java", Perl: "perl", "Shell Scripting": "bash",
  TypeScript: "typescript", JavaScript: "javascript", PyTest: "pytest", "React.js": "react", HTML: "html5", CSS: "css3",
  "Spring Boot": "spring", Oracle: "oracle", MySQL: "mysql", MongoDB: "mongodb", "Node.js": "nodejs", JUnit: "junit",
  Jest: "jest", Postman: "postman", AWS: "amazonwebservices", Docker: "docker", "Kubernetes (K8s)": "kubernetes",
  Kafka: "apachekafka", "Linux/UNIX": "linux", "Git/GitHub": "git", Pandas: "pandas", NumPy: "numpy",
};

export function SkillName({ name }: { name: string }) {
  const icon = icons[name];
  const variant = icon === "amazonwebservices" ? "original-wordmark" : "original";
  return (
    <span className="inline-flex items-center gap-2">
      {icon && (
        <img
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${icon}/${icon}-${variant}.svg`}
          alt=""
          loading="lazy"
          onError={(e) => (e.currentTarget.hidden = true)}
          className="size-6 rounded bg-white p-0.5"
        />
      )}
      {name}
    </span>
  );
}

const link = "underline underline-offset-2";

export function ResumePreview() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:text-foreground">
        Resume
      </button>
      <dialog ref={ref} aria-label="Resume preview" className="m-auto h-[90dvh] max-h-none w-[min(56rem,96vw)] overflow-hidden rounded-xl border bg-surface p-0 text-foreground backdrop:bg-black/70">
        <div className="flex h-full flex-col">
          <div className="flex justify-end gap-4 p-3 text-sm">
            <a className={link} href={profile.resume} target="_blank" rel="noreferrer">Open in Drive</a>
            <a className={link} href={profile.resumeDownload}>Download PDF</a>
            <button type="button" className={link} onClick={() => ref.current?.close()}>Close</button>
          </div>
          {/* Drive's /preview address can be framed, unlike /view. */}
          <iframe src={profile.resume.replace(/\/view.*$/, "/preview")} title="Resume PDF" loading="lazy" className="w-full flex-1 bg-white" />
        </div>
      </dialog>
    </>
  );
}
