"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

interface ExperienceProps {
  content: {
    title: string;
    items: {
      year: string;
      title: string;
      company: string;
    }[];
  };
}

export default function Experience({ content }: ExperienceProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="experience" className="w-full bg-card py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className={cn("flex flex-col items-center justify-center space-y-4 text-center", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">{content.title}</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">My Illustrious Career</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A journey of a thousand miles begins with a single step... usually in the wrong direction.
          </p>
          <div className="mt-6">
             <Image
              src="/pratham3.png"
              alt="A picture of Pratham"
              width={128}
              height={128}
              className="rounded-full shadow-lg"
              data-ai-hint="person"
            />
          </div>
        </div>
        <div className={cn("relative mt-12", isVisible ? "animate-fade-in-up" : "opacity-0")} style={{ animationDelay: '0.2s' }}>
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
          <div className="space-y-8">
            {content.items.map((item, index) => (
              <div key={index} className="relative flex items-center md:w-full">
                <div className={cn(
                  "flex w-1/2 items-center",
                  index % 2 === 0 ? "justify-start" : "justify-end md:ml-[50%] md:pl-8"
                )}>
                  <div className={cn(
                    "w-full rounded-lg border bg-background p-4 shadow-md transition-transform duration-300 hover:scale-105",
                     index % 2 === 0 ? "md:mr-8 md:text-right" : "md:text-left"
                  )}>
                    <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary"></div>
                    <p className="text-sm text-muted-foreground">{item.year}</p>
                    <h3 className="font-headline text-lg font-bold text-primary">{item.title}</h3>
                    <p className="text-sm">{item.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
