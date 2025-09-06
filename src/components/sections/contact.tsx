"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

const FormSchema = z.object({
  type: z.enum(["leaks", "hire", "single", "help", "collab", "bug"], {
    required_error: "You need to select a reason to bother me.",
  }),
});

interface ContactProps {
  content: {
    title: string;
    caption: string;
    options: { id: string; label: string }[];
    button: string;
  };
}

export default function Contact({ content }: ContactProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    toast({
      title: "Message 'Sent'!",
      description: "Thanks for your submission. It has been promptly ignored.",
      variant: "default",
    });
  }

  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-md px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center animate-fade-in-up">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">{content.title}</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">{content.caption}</h2>
        </div>
        <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>What's your excuse?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        {content.options.map((option) => (
                          <FormItem key={option.id} className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value={option.id} />
                            </FormControl>
                            <FormLabel className="font-normal">{option.label}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">{content.button}</Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
