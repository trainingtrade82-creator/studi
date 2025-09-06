"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import SkillsChart from "@/components/skills-chart";

interface AboutProps {
  aboutContent: {
    p1: string;
    p2: string;
    p3: string;
  };
  skillsContent: {
    name: string;
    value: number;
    fill: string;
  }[];
}

export default function About({ aboutContent, skillsContent }: AboutProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="about" className="w-full bg-card py-12 md:py-24 lg:py-32">
      <div className="container mx-auto grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-20">
        <div
          className={cn(
            "flex justify-center opacity-0",
            isVisible ? "animate-fade-in-up" : ""
          )}
          style={{ animationDelay: "0.2s" }}
        >
          <Image
            src="/pratham2.png"
            alt="A picture of Pratham"
            width={400}
            height={400}
            className="rounded-lg shadow-2xl"
            data-ai-hint="person"
          />
        </div>
        <div
          className={cn(
            "flex flex-col space-y-8 opacity-0",
            isVisible ? "animate-fade-in-up" : ""
          )}
        >
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">About Me</div>
            <h2 className="mt-2 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              A Master of None
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed">
              {aboutContent.p1}
            </p>
            <p className="text-muted-foreground md:text-lg/relaxed">
              {aboutContent.p2}
            </p>
            <p className="text-muted-foreground md:text-lg/relaxed">
              {aboutContent.p3}
            </p>
          </div>
          <div className="w-full">
            <SkillsChart data={skillsContent} />
          </div>
        </div>
      </div>
    </section>
  );
}
