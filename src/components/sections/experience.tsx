"use client";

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
        </div>
        <div className={cn("relative mt-12", isVisible ? "animate-fade-in-up" : "opacity-0")} style={{ animationDelay: '0.2s' }}>
          <div className="absolute left-4 top-0 h-full w-0.5 -translate-x-1/2 bg-border md:left-1/2"></div>
          <div className="space-y-8">
            {content.items.map((item, index) => (
              <div key={index} className="relative flex items-center md:w-1/2 md:odd:self-end md:odd:pl-8 md:even:self-start md:even:pr-8">
                <div className="absolute left-4 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary md:left-auto md:right-0 md:odd:left-0 md:odd:right-auto md:odd:-translate-x-1/2 md:even:left-1/2 md:even:-translate-x-1/2"></div>
                <div className="w-full rounded-lg border bg-background p-4 shadow-md transition-transform duration-300 hover:scale-105 ml-10 md:ml-0 md:text-left md:even:text-right">
                  <p className="text-sm text-muted-foreground">{item.year}</p>
                  <h3 className="font-headline text-lg font-bold text-primary">{item.title}</h3>
                  <p className="text-sm">{item.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
