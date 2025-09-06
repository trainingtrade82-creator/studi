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
        src="/pratham-hero.jpg.png"
        alt="A picture of Pratham"
        fill
        className="object-cover object-top"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative mx-auto flex min-h-[calc(100vh-57px)] w-full max-w-7xl items-end justify-center px-4 pb-20 text-center md:items-center md:pb-0">
        <div className={cn("space-y-4 text-white/80", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {content.title}
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-slate-200/90 md:text-xl">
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
