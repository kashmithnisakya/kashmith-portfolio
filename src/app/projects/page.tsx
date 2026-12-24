import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/sections/projects-explorer";
import { projects } from "@/data/projects";

const description =
  "Agentic AI platforms, product backends, open-source infrastructure, and published research. Mostly production systems with real users.";

export const metadata: Metadata = {
  title: "Projects",
  description,
};

export default function ProjectsPage() {
  const live = projects.filter((project) => project.href).length;
  const openSource = projects.filter((project) => project.github).length;

  return (
    <section id="projects" className="scroll-mt-24 pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <header className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
              Selected work
            </p>
            <h1 className="text-gradient mt-4 w-fit pb-2 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Projects that ship
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-pretty text-muted-foreground">
              {description}
            </p>
            <dl className="mt-6 flex gap-8">
              <Stat label="Projects" value={projects.length} />
              <Stat label="With a live site" value={live} />
              <Stat label="Code on GitHub" value={openSource} />
            </dl>
          </div>
        </header>

        <ProjectsExplorer projects={projects} />
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-2xl font-semibold">{value}</dd>
    </div>
  );
}
