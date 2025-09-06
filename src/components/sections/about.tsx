"use client";

import SkillsChart from "@/components/skills-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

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
        <div className={cn("space-y-4", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">About Me</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            A Master of None
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {content.p1}
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {content.p2}
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {content.p3}
          </p>
        </div>
        <div
          className={cn("opacity-0", isVisible ? "animate-fade-in-up" : "")}
          style={{ animationDelay: '0.2s' }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Skills (Funny Percentages)</CardTitle>
            </CardHeader>
            <CardContent>
              <SkillsChart data={skills} />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
