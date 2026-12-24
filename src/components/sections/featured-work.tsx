import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  IndexRow,
  ShowcaseRow,
  numberProjects,
} from "@/components/sections/project-rows";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export function FeaturedWork() {
  const featured = numberProjects(
    projects.filter((project) => project.featured),
  );
  const showcase = featured.filter((project) => project.image);
  const rest = featured.filter((project) => !project.image);

  return (
    <section id="featured" className="scroll-mt-24 pt-4 pb-20 sm:pt-8 sm:pb-24">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <header className="grid gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
              Featured work
            </p>
            <h2 className="text-gradient mt-4 w-fit pb-1 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              What I&apos;m building
            </h2>
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-5">
            <p className="text-base text-pretty text-muted-foreground">
              Open-source infrastructure, live products, and what I&apos;m
              building now.
            </p>
            <Button asChild variant="outline">
              <Link href="/projects">
                All {projects.length} projects <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </header>

        {showcase.length > 0 && (
          <div className="divide-y divide-border border-b border-border">
            {showcase.map((project, index) => (
              <BlurFade key={project.title} delay={0.04}>
                <ShowcaseRow project={project} flip={index % 2 === 1} />
              </BlurFade>
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <ul className="divide-y divide-border border-b border-border">
            {rest.map((project) => (
              <li key={project.title}>
                <BlurFade delay={0.02}>
                  <IndexRow project={project} />
                </BlurFade>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
