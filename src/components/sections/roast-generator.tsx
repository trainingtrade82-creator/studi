"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { generatePersonalizedRoast, type GeneratePersonalizedRoastInput } from "@/ai/flows/generate-personalized-roasts";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  skillsAndExperiences: z.string().min(10, "Come on, give me at least 10 characters to work with."),
});

interface RoastGeneratorProps {
  content: {
    title: string;
    subtitle: string;
    placeholder: string;
    button: string;
  };
}

export default function RoastGenerator({ content }: RoastGeneratorProps) {
  const [roast, setRoast] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { ref, isVisible } = useScrollAnimation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skillsAndExperiences: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRoast(null);
    try {
      const input: GeneratePersonalizedRoastInput = {
        skillsAndExperiences: values.skillsAndExperiences,
      };
      const result = await generatePersonalizedRoast(input);
      setRoast(result.roast);
    } catch (error) {
      console.error("Failed to generate roast:", error);
      setRoast("The AI is too busy laughing at you to generate a roast. Try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section ref={ref} id="roast-me" className="w-full bg-card py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-2xl px-4 md:px-6">
        <div className={cn("flex flex-col items-center justify-center space-y-4 text-center", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">AI-Powered</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">{content.title}</h2>
          <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className={cn("mt-8", isVisible ? "animate-fade-in-up" : "opacity-0")} style={{ animationDelay: '0.2s' }}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="skillsAndExperiences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Your Skills & Experiences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={content.placeholder}
                        className="min-h-[100px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Roasting...
                  </>
                ) : (
                  content.button
                )}
              </Button>
            </form>
          </Form>
        </div>

        {(isLoading || roast) && (
          <div className={cn("mt-8", isVisible ? "animate-fade-in-up" : "opacity-0")} style={{ animationDelay: '0.4s' }}>
            <Card>
              <CardHeader>
                <CardTitle>The Verdict</CardTitle>
                <CardDescription>Our highly sophisticated AI has spoken.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Analyzing your questionable life choices...</span>
                  </div>
                ) : (
                  <p className="text-lg italic text-primary">&ldquo;{roast}&rdquo;</p>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}
