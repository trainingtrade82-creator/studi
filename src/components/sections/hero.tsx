"use client";

import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

interface HeroProps {
  content: {
    title: string;
    subtitle: string;
    button: string;
  };
}

export default function Hero({ content }: HeroProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="w-full">
      <div className="container mx-auto flex min-h-[calc(100vh-57px)] flex-col items-center justify-center gap-6 px-4 text-center md:px-6">
        <div className={cn("space-y-4", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {content.title}
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
            {content.subtitle}
          </p>
        </div>
        <div
          className={cn(isVisible ? "animate-fade-in-up" : "opacity-0")}
          style={{ animationDelay: '0.2s' }}
        >
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            {content.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
