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
        <div className={cn("relative mt-12 pl-6 md:pl-0", isVisible ? "animate-fade-in-up" : "")} style={{ animationDelay: '0.2s' }}>
          <div className="absolute left-6 top-0 h-full w-0.5 -translate-x-1/2 bg-border md:left-1/2"></div>
          {content.items.map((item, index) => (
            <div key={index} className="flex items-center w-full my-6 md:my-0">
              <div className="md:w-1/2 md:[&_>_div]:max-w-md md:pr-8 md:text-right w-full">
                <div className={`p-4 bg-background rounded-lg shadow-md border transform transition-transform duration-300 hover:scale-105 ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto md:text-left md:pl-16'}`}>
                  <p className="text-sm text-muted-foreground">{item.year}</p>
                  <h3 className="font-headline text-lg font-bold text-primary">{item.title}</h3>
                  <p className="text-sm">{item.company}</p>
                </div>
              </div>
              <div className="absolute left-6 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background md:left-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}