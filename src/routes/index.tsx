import { createFileRoute } from "@tanstack/react-router";
import { motion, MotionConfig, useScroll } from "motion/react";

import { Experience } from "@/components/portfolio/experience";
import { Hero, SiteHeader } from "@/components/portfolio/hero";
import { Projects } from "@/components/portfolio/projects";
import { Contact, Education, Research, SiteFooter, Skills } from "@/components/portfolio/sections";
import { projectFilters, type ProjectFilter } from "@/data/portfolio";

const title = "Aniket Mishra — Software & Applied AI Engineer";
const description =
  "Software & Applied AI Engineer with 3+ years building distributed backend systems and production LLM/RAG workflows. Open to opportunities, immediate joiner.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { stack?: string } => {
    const stack = search["stack"];
    return typeof stack === "string" && stack ? { stack } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { stack } = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: ProjectFilter = projectFilters.find((f) => f === stack) ?? "All";
  const { scrollYProgress } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <motion.div
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-brand via-brand-2 to-brand-3"
        />
        <SiteHeader />
        <main>
          <Hero />
          <Experience />
          <Skills />
          <Projects
            filter={filter}
            onFilterChange={(next) =>
              navigate({
                to: ".",
                search: next === "All" ? {} : { stack: next },
                replace: true,
                resetScroll: false,
              })
            }
          />
          <Research />
          <Education />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
