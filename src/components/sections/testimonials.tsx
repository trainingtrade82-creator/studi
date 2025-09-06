"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

interface TestimonialsProps {
  content: {
    title: string;
    items: {
      author: string;
      role: string;
      text: string;
      avatar: string;
    }[];
  };
}

export default function Testimonials({ content }: TestimonialsProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className={cn("flex flex-col items-center justify-center space-y-4 text-center", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">{content.title}</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">What People Say</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            My fan club is small but very, very honest.
          </p>
        </div>
        <div className="mx-auto mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <div
              key={index}
              className={cn("opacity-0", isVisible ? "animate-fade-in-up" : "")}
              style={{ animationDelay: `${0.2 * (index + 1)}s` }}
            >
              <Card className="h-full bg-card">
                <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-lg italic text-foreground">&ldquo;{item.text}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-4">
                    <Avatar>
                      <AvatarImage data-ai-hint="person" src={`https://picsum.photos/seed/${item.author}/40/40`} alt={item.author} />
                      <AvatarFallback>{item.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{item.author}</p>
                      <p className="text-sm text-muted-foreground">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
