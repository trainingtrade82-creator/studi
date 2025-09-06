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
    <section ref={ref} className="relative w-full">
      <Image
        src="https://picsum.photos/seed/pratham-hero/1920/1080"
        alt="A picture of Pratham"
        fill
        className="object-cover"
        data-ai-hint="person"
        priority
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative container mx-auto flex min-h-[calc(100vh-57px)] items-center justify-center text-center md:justify-start md:text-left">
        <div className={cn("space-y-4 md:w-2/3 lg:w-1/2", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {content.title}
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-slate-200 md:text-xl">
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
      </div>
    </section>
  );
}
