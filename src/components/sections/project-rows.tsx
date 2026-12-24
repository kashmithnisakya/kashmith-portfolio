import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { GitHubIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/** A project with its display number, such as "01". */
export interface NumberedProject extends Project {
  number: string;
}

/** Numbers projects in order, starting from 01. */
export function numberProjects(projects: Project[]): NumberedProject[] {
  return projects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0"),
  }));
}

export function ShowcaseRow({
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

export function IndexRow({ project }: { project: NumberedProject }) {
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
