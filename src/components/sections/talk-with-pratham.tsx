
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Send } from "lucide-react";
import { format } from "date-fns";

import { chatWithPratham, type ChatWithPrathamInput } from "@/ai/flows/talk-with-pratham";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  message: z.string().min(1, "Don't be shy, ask me something."),
});

interface TalkWithPrathamProps {
  content: {
    title: string;
    subtitle: string;
    placeholder: string;
  };
}

interface Message {
  text: string;
  sender: "user" | "pratham";
  timestamp: string;
}

export default function TalkWithPratham({ content }: TalkWithPrathamProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { ref, isVisible } = useScrollAnimation();
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  useEffect(() => {
    // Set initial message on client-side to avoid hydration errors
    setMessages([
      {
        text: content.subtitle,
        sender: "pratham",
        timestamp: new Date().toISOString(),
      },
    ]);
  }, [content.subtitle]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const userMessage: Message = { text: values.message, sender: "user", timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    try {
      const input: ChatWithPrathamInput = { message: values.message };
      const result = await chatWithPratham(input);
      const prathamMessage: Message = { text: result.response, sender: "pratham", timestamp: new Date().toISOString() };
      setMessages((prev) => [...prev, prathamMessage]);
    } catch (error) {
      console.error("Failed to get response from Pratham:", error);
      const errorMessage: Message = { text: "My brain just short-circuited. Ask me something easier, like what's 1+1.", sender: "pratham", timestamp: new Date().toISOString() };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section ref={ref} id="talk-with-pratham" className="w-full bg-card py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-2xl px-4 md:px-6">
        <div className={cn("flex flex-col items-center justify-center space-y-4 text-center", isVisible ? "animate-fade-in-up" : "opacity-0")}>
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">AI-Powered</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">{content.title}</h2>
          <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className={cn("mt-8", isVisible ? "animate-fade-in-up" : "")} style={{ animationDelay: '0.2s' }}>
          <div className="rounded-lg border bg-background p-4">
            <div ref={chatContainerRef} className="h-80 overflow-y-auto space-y-4 pr-4">
              {messages.map((msg, index) => (
                <div key={index} className={cn("flex flex-col", msg.sender === 'user' ? 'items-end' : 'items-start')}>
                  <div className={cn("flex items-start gap-3", msg.sender === 'user' ? 'justify-end' : '')}>
                    {msg.sender === 'pratham' && (
                      <Avatar>
                        <AvatarImage data-ai-hint="person" src="/pratham4.jpg" />
                        <AvatarFallback>P</AvatarFallback>
                      </Avatar>
                    )}
                    <div className={cn("max-w-[75%] rounded-lg p-3 text-sm", msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                      <p>{msg.text}</p>
                    </div>
                     {msg.sender === 'user' && (
                      <Avatar>
                        <AvatarImage data-ai-hint="person" src="https://picsum.photos/seed/user_avatar/128/128" />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                  <span className={cn("mt-1 text-xs text-muted-foreground", msg.sender === 'user' ? 'mr-12' : 'ml-12' )}>
                    {format(new Date(msg.timestamp), "h:mm a")}
                  </span>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage data-ai-hint="person" src="/pratham4.jpg" />
                      <AvatarFallback>P</AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-lg p-3 flex items-center">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      <span className="text-sm text-muted-foreground">Thinking of a self-own...</span>
                    </div>
                  </div>
              )}
            </div>
            <div className="mt-4 border-t pt-4">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input placeholder={content.placeholder} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="icon" disabled={isLoading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
