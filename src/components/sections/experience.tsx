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
          <div className="absolute left-0 right-0 top-0 mx-auto h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2"></div>
          <div className="space-y-8">
            {content.items.map((item, index) => (
              <div key={index} className="relative flex items-center md:w-full">
                <div className={cn(
                  "w-full md:w-1/2",
                  index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:ml-[50%]"
                )}>
                  <div className="rounded-lg border bg-background p-4 shadow-md transition-transform duration-300 hover:scale-105">
                    <div className="absolute left-0 right-0 top-1/2 mx-auto h-4 w-4 -translate-y-1/2 rounded-full border-4 border-background bg-primary md:left-1/2 md:-translate-x-1/2"></div>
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
