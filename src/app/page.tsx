
"use client";

import { useState } from "react";
import { standardContent, spicyContent, type Content } from "@/lib/content";

import Header from "@/components/header";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Achievements from "@/components/sections/achievements";
import Experience from "@/components/sections/experience";
import Testimonials from "@/components/sections/testimonials";
import TalkWithPratham from "@/components/sections/talk-with-pratham";
import Contact from "@/components/sections/contact";
import Footer from "@/components/footer";
import { standardContent as standardContentData } from "@/lib/content";

export default function Home() {
  const [isSpicy, setIsSpicy] = useState(false);
  const content: Content & { skills: typeof standardContentData.skills } = isSpicy ? spicyContent : standardContent;

  const handleToggleSpicy = (checked: boolean) => {
    setIsSpicy(checked);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header isSpicy={isSpicy} onToggle={handleToggleSpicy} />
      <main className="flex-1">
        <Hero content={content.hero} />
        <About aboutContent={content.about} skillsContent={content.skills} />
        <Achievements content={content.achievements} />
        <Experience content={content.experience} />
        <Testimonials content={content.testimonials} />
        <TalkWithPratham content={content.talkWithPratham} />
        <Contact content={content.contact} />
      </main>
      <Footer />
    </div>
  );
}
