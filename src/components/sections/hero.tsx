"use client";

import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import Image from "next/image";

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
      <div className="container mx-auto grid min-h-[calc(100vh-57px)] grid-cols-1 items-center gap-12 px-4 text-center md:grid-cols-2 md:px-6 md:text-left">
        <div className={cn("space-y-4", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {content.title}
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
            {content.subtitle}
          </p>
          <div
            className={cn("mt-4", isVisible ? "animate-fade-in-up" : "opacity-0")}
            style={{ animationDelay: '0.2s' }}
          >
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              {content.button}
            </Button>
          </div>
        </div>
        <div
          className={cn("flex justify-center", isVisible ? "animate-fade-in-up" : "opacity-0")}
          style={{ animationDelay: '0.4s' }}
        >
          <Image
            src="https://picsum.photos/seed/pratham-hero/400/400"
            alt="A picture of Pratham"
            width={400}
            height={400}
            className="rounded-full object-cover aspect-square"
            data-ai-hint="person"
          />
        </div>
      </div>
    </section>
  );
}
