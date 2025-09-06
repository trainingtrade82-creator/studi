
"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import SkillsChart from "../skills-chart";
import type { Content } from "@/lib/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { standardContent } from "@/lib/content";

interface AboutProps {
  aboutContent: Content["about"];
  skillsContent: typeof standardContent.skills;
}

export default function About({ aboutContent, skillsContent }: AboutProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="about" className="w-full bg-card py-12 md:py-24 lg:py-32">
      <div className="container mx-auto grid items-start justify-center gap-12 px-4 md:px-6">
        <div
          className={cn(
            "flex flex-col items-center space-y-8 text-center opacity-0",
            isVisible ? "animate-fade-in-up" : ""
          )}
        >
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <div className="space-y-4">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">About Me</div>
                <h2 className="mt-2 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                  A Master of None
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-left text-muted-foreground md:text-lg/relaxed">
                <li>{aboutContent.p1}</li>
                <li>{aboutContent.p2}</li>
                <li>{aboutContent.p3}</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div
          className={cn(
            "flex justify-center opacity-0",
            isVisible ? "animate-fade-in-up" : ""
          )}
          style={{ animationDelay: "0.2s" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1640951613773-54706e06851d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHx1c2VyfGVufDB8fHx8MTc1NzE2NTc0OHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="A picture of Pratham"
            width={300}
            height={300}
            className="rounded-lg shadow-2xl"
            data-ai-hint="person"
          />
        </div>

        <div
          className={cn(
            "w-full max-w-md justify-self-center opacity-0",
            isVisible ? "animate-fade-in-up" : ""
          )}
          style={{ animationDelay: "0.4s" }}
        >
          <SkillsChart data={skillsContent} />
        </div>
      </div>
    </section>
  );
}
