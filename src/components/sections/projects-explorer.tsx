"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { GitHubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project, ProjectGroup } from "@/types";

const GROUPS: ProjectGroup[] = ["Products", "Open source", "Personal", "Research"];

type Filter = "All" | ProjectGroup;

interface NumberedProject extends Project {
  number: string;
}

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  // Numbers follow the full list, so a project keeps its number when filtered.
  const numbered: NumberedProject[] = projects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0"),
  }));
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

function ShowcaseRow({
  project,
  flip,
}: {
  project: NumberedProject;
  flip: boolean;
}) {
  const image = project.image!;

  return (
    <article className="grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
      <div
        className={cn(
          "lg:col-span-7",
          flip && "lg:order-last",
        )}
      >
        <div className="grain relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-panel ring-1 ring-border ring-inset">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 640px, 100vw"
            className={cn(
              "absolute",
              image.fit === "cover"
                ? "inset-x-[6%] top-[8%] h-auto w-[88%] rounded-t-xl shadow-2xl ring-1 ring-border"
                : "inset-[8%] h-[84%] w-[84%] object-contain drop-shadow-2xl",
            )}
          />
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="flex items-center gap-3 font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
          <span className="text-foreground">{project.number}</span>
          <span aria-hidden="true" className="h-px w-8 bg-border" />
          {project.category}
        </p>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-2 text-base text-muted-foreground">
          {project.tagline}
        </p>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.highlight && (
            <Badge variant="accent" className="whitespace-normal">
              {project.highlight}
            </Badge>
          )}
          {project.tech.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>

        <ProjectLinks project={project} className="mt-7" />
      </div>
    </article>
  );
}

function IndexRow({ project }: { project: NumberedProject }) {
  return (
    <article className="grid gap-4 py-8 lg:grid-cols-12 lg:gap-8">
      <p className="font-mono text-xs text-muted-foreground lg:col-span-1 lg:pt-1.5">
        {project.number}
      </p>

      <div className="lg:col-span-4">
        <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
          {project.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
        {project.highlight && (
          <Badge variant="accent" className="mt-3 whitespace-normal">
            {project.highlight}
          </Badge>
        )}
      </div>

      <div className="lg:col-span-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <ProjectLinks
        project={project}
        compact
        className="lg:col-span-2 lg:flex-col lg:items-end"
      />
    </article>
  );
}

function ProjectLinks({
  project,
  compact = false,
  className,
}: {
  project: Project;
  compact?: boolean;
  className?: string;
}) {
  if (!project.href && !project.github) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {project.href && (
        <Button asChild size={compact ? "sm" : "default"}>
          <a href={project.href} target="_blank" rel="noopener noreferrer">
            Visit <ArrowUpRight />
            <span className="sr-only">{project.title} website</span>
          </a>
        </Button>
      )}
      {project.github && (
        <Button asChild variant="outline" size={compact ? "sm" : "default"}>
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon className="size-4" /> GitHub
            <span className="sr-only">: {project.title}</span>
          </a>
        </Button>
      )}
    </div>
  );
}
