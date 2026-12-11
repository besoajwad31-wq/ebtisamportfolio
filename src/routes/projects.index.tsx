import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import {
  featuredProjectSlug,
  projectFilters,
  projectShowcase,
  type ProjectFilter,
} from "@/content/projects";
import { ContactSection } from "@/components/site/ContactSection";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Rules } from "@/components/site/ProjectVisual";
import { Container } from "@/components/site/ui";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Ebtisam Alshiyamy · Industrial & Systems Engineering" },
      {
        name: "description",
        content:
          "Projects by Ebtisam Alshiyamy: the MODAQEQ plan pre-checking concept, hackathons, a solar-powered phone case, reverse engineering and a quality control case study.",
      },
      { property: "og:title", content: "Projects — Ebtisam Alshiyamy" },
      {
        property: "og:description",
        content: "Systems, engineering design and hackathon work by an Industrial & Systems Engineering student.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

type FilterId = "all" | ProjectFilter;

function ProjectsPage() {
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = projectShowcase.filter((p) => filter === "all" || p.filter === filter);
  const featured = visible.find((p) => p.slug === featuredProjectSlug);
  const rest = visible.filter((p) => p.slug !== featuredProjectSlug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border pb-16 pt-40 md:pb-20 md:pt-48">
        {/* Drafting lines that draw in once */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full text-primary" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1000 400">
          <path className="animate-draw" style={{ ["--dash" as string]: 1000 }} d="M0 330 H1000" stroke="currentColor" strokeOpacity="0.12" />
          <path className="animate-draw" style={{ ["--dash" as string]: 400, animationDelay: "300ms" }} d="M780 0 V400" stroke="currentColor" strokeOpacity="0.1" />
          <path className="animate-draw" style={{ ["--dash" as string]: 400, animationDelay: "500ms" }} d="M920 0 V400" stroke="currentColor" strokeOpacity="0.06" />
        </svg>
        <Container className="relative">
          <p className="label-mono animate-rise flex items-center gap-3 text-primary">
            <span className="text-muted-foreground">02</span>
            <span className="h-px w-8 bg-lime" aria-hidden="true" />
            Applied Engineering &amp; Innovation
          </p>
          <h1 className="animate-rise mt-6 max-w-5xl text-5xl leading-[1] md:text-8xl" style={{ animationDelay: "120ms" }}>
            Projects <em className="text-primary">&amp; Case Studies</em>
          </h1>
          <p className="animate-rise prose-editorial mt-8 max-w-2xl text-muted-foreground" style={{ animationDelay: "240ms" }}>
            Exploring problems. Analyzing systems. Building practical solutions.
          </p>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-col gap-6 border-b border-border pb-6 md:flex-row md:items-center md:justify-between">
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {projectFilters.map((f) => {
                const active = f.id === filter;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={`label-mono relative h-10 rounded-full border px-5 transition-all duration-300 ${
                      active
                        ? "border-ink bg-ink text-paper"
                        : "border-border-strong text-muted-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    {active && <span className="me-2 inline-block h-1.5 w-1.5 rounded-full bg-lime align-middle" aria-hidden="true" />}
                    {f.label}
                  </button>
                );
              })}
            </div>
            <p className="label-mono text-muted-foreground" aria-live="polite">
              {String(visible.length).padStart(2, "0")} {visible.length === 1 ? "entry" : "entries"}
            </p>
          </div>

          <div key={filter} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured && (
              <Link
                to="/projects/$slug"
                params={{ slug: featured.slug }}
                aria-label={`Open case study: ${featured.title}`}
                className="animate-card-in group tech-frame grid overflow-hidden bg-ink text-paper shadow-card transition-transform duration-500 hover:-translate-y-1 md:col-span-2 lg:col-span-3 lg:grid-cols-[1.1fr_1fr]"
              >
                <div className="flex flex-col p-8 md:p-12">
                  <p className="label-mono flex items-center gap-3 text-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" /> Featured case study
                  </p>
                  <p className="label-mono mt-5 text-paper/65">{featured.category}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {featured.tags.map((t) => (
                      <span key={t} className="label-mono rounded-full border border-paper/25 px-3 py-1.5 text-[0.625rem] opacity-80">{t}</span>
                    ))}
                  </div>
                  <h2 className="mt-6 text-4xl leading-[1.05] md:text-6xl">{featured.title}</h2>
                  <p className="mt-5 max-w-xl leading-relaxed opacity-80">{featured.summary}</p>
                  {featured.highlights && (
                    <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-paper/15 pt-6">
                      {featured.highlights.map((h) => (
                        <div key={h.label}>
                          <dt className="sr-only">{h.label}</dt>
                          <dd className="font-display text-3xl text-lime md:text-4xl">{h.value}</dd>
                          <dd className="mt-1 text-xs leading-snug opacity-70">{h.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <span className="label-mono mt-auto inline-flex items-center gap-3 pt-10 text-lime">
                    Explore Case Study
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-lime/60 transition-all duration-500 group-hover:rotate-45 group-hover:bg-lime group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </div>
                <div className="relative min-h-64 border-t border-paper/10 lg:border-s lg:border-t-0">
                  <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] [&_text]:fill-current [&_text]:opacity-60">
                    <Rules className="text-lime" />
                  </div>
                  <p className="label-mono absolute bottom-4 start-6 opacity-50">Schematic illustration · not a product screenshot</p>
                </div>
              </Link>
            )}
            {rest.map((p, i) => (
              <div key={p.slug} className="animate-card-in" style={{ animationDelay: `${120 + i * 90}ms` }}>
                <ProjectCard project={p} priority={i < 2} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactSection index="—" />
    </>
  );
}
