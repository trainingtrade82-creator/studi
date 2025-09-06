"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "@/components/icons";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

interface AchievementsProps {
  content: {
    title: string;
    items: string[];
  };
}

export default function Achievements({ content }: AchievementsProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="achievements" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className={cn("flex flex-col items-center justify-center space-y-4 text-center", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">{content.title}</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">My Glorious Wins</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Behold, the trophies of my questionable life choices.
          </p>
        </div>
        <div className="mx-auto mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <div
              key={index}
              className={cn("opacity-0", isVisible ? "animate-fade-in-up" : "")}
              style={{ animationDelay: `${0.2 * (index + 1)}s` }}
            >
              <Card className="h-full transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span>Achievement #{index + 1}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
