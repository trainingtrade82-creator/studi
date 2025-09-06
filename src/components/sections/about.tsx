
"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import SkillsChart from "@/components/skills-chart";

interface AboutProps {
  content: {
    p1: string;
    p2: string;
    p3: string;
  };
  skills: {
    name: string;
    value: number;
    fill: string;
  }[];
}

export default function About({ content, skills }: AboutProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="about" className="w-full bg-card py-12 md:py-24 lg:py-32">
      <div className="container mx-auto grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-20">
        <div
          className={cn("opacity-0", isVisible ? "animate-fade-in-up" : "")}
          style={{ animationDelay: '0.2s' }}
        >
          <Image
            src="/pratham2.png"
            alt="A picture of Pratham"
            width={600}
            height={600}
            className="rounded-lg shadow-2xl mx-auto"
            data-ai-hint="person"
          />
        </div>
        <div className={cn("flex flex-col space-y-4", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <div>
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">About Me</div>
            <h2 className="mt-2 font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              A Master of None
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {content.p1}
            </p>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {content.p2}
            </p>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {content.p3}
            </p>
          </div>
          <div className="space-y-4">
             <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">My Useless Skills</div>
             <SkillsChart data={skills} />
          </div>
        </div>
      </div>
    </section>
  );
}
