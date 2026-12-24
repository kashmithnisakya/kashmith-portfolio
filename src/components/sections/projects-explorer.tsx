"use client";

import { useState } from "react";
import {
  IndexRow,
  ShowcaseRow,
  numberProjects,
} from "@/components/sections/project-rows";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";
import type { Project, ProjectGroup } from "@/types";

const GROUPS: ProjectGroup[] = ["Products", "Open source", "Personal", "Research"];

type Filter = "All" | ProjectGroup;

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  // Numbers follow the full list, so a project keeps its number when filtered.
  const numbered = numberProjects(projects);
  const visible =
    filter === "All"
      ? numbered
      : numbered.filter((project) => project.group === filter);
  const showcase = visible.filter((project) => project.image);
  const rest = visible.filter((project) => !project.image);

  const counts = new Map<Filter, number>([["All", projects.length]]);
  for (const group of GROUPS) {
    counts.set(group, projects.filter((p) => p.group === group).length);
  }

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects"
        className="flex flex-wrap gap-2 border-b border-border pb-8"
      >
        {(["All", ...GROUPS] as Filter[]).map((option) => {
          const active = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option)}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-input hover:text-foreground",
              )}
            >
              {option}
              <span
                className={cn(
                  "font-mono text-xs",
                  active ? "text-primary-foreground/70" : "text-muted-foreground/70",
                )}
              >
                {counts.get(option)}
              </span>
            </button>
          );
        })}
      </div>

      {showcase.length > 0 && (
        <div className="divide-y divide-border">
          {showcase.map((project, index) => (
            <BlurFade key={project.title} delay={0.04}>
              <ShowcaseRow project={project} flip={index % 2 === 1} />
            </BlurFade>
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <div className={cn(showcase.length > 0 && "mt-8")}>
          {showcase.length > 0 && (
            <h2 className="border-b border-border pb-4 font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
              More work
            </h2>
          )}
          <ul className="divide-y divide-border">
            {rest.map((project) => (
              <li key={project.title}>
                <BlurFade delay={0.02}>
                  <IndexRow project={project} />
                </BlurFade>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
