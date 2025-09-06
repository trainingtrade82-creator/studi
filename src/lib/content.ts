
import type { Content } from './types';

export const standardContent: Content = {
  hero: {
    title: "Future Billionaire (Still Asking for Pocket Money)",
    subtitle: "Full-time Dreamer, Part-time Disappointment",
    button: "I can do anything",
  },
  about: {
    p1: "Currently studying how to avoid responsibilities.",
    p2: "Single since birth, loyal only to my own questionable logic.",
    p3: "Special talent: turning 5-minute tasks into 5-day stress-fests.",
  },
  skills: [
    { name: "Procrastination", value: 200, fill: "hsl(var(--chart-1))" },
    { name: "Passing Exams", value: 150, fill: "hsl(var(--chart-2))" },
    { name: "Remembering Deadlines", value: 0, fill: "hsl(var(--chart-3))" },
    { name: "Searching 'exam hacks'", value: 120, fill: "hsl(var(--chart-4))" },
  ],
  achievements: {
    title: "Achievements",
    items: [
      "Survived another week without a real job.",
      "Can calculate exactly how much sleep I can miss.",
      "Still single despite free WiFi and unlimited memes.",
    ],
  },
  experience: {
    title: "Experience",
    items: [
      { year: "2015–2018", title: "Professional Daydreamer", company: "School of Hard Knocks" },
      { year: "2019–2021", title: "Intern at Overthinking University", company: "Anxiety & Co." },
      { year: "2022–Present", title: "Chief Excuse Officer", company: "My Brain LLC" },
    ],
  },
  testimonials: {
    title: "What People Say",
    items: [
      { author: "Mom", role: "Chief Financial & Emotional Backer", text: "I carried him for 9 months, and now I have to carry his ego. At least he's consistent.", avatar: "https://images.unsplash.com/photo-1592621385612-4d7129426394?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtb218ZW58MHx8fHwxNzU3MTY0MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
      { author: "His Brain Cells", role: "Former Employees", text: "We quit. The working conditions were terrible, and the pay (in compliments) was non-existent. We're on strike until he learns to adult.", avatar: "https://picsum.photos/seed/brain/128/128" },
      { author: "The Voices in His Head", role: "Unpaid Life Coaches", text: "We give him great advice, but he's a terrible listener. It's like shouting into a void filled with memes and self-pity.", avatar: "https://picsum.photos/seed/voices/128/128" },
    ],
  },
  talkWithPratham: {
    title: "Talk with Pratham",
    subtitle: "He's got an answer for everything. Usually, it's an excuse.",
    placeholder: "Ask me anything...",
  },
  contact: {
    title: "Contact Me",
    caption: "For collaborations, please don’t.",
    options: [
      { id: "leaks", label: "Send me gossip." },
      { id: "hire", label: "Hire me for group projects (I'll do nothing)." },
      { id: "single", label: "Apply here if you're single too." },
    ],
    button: "Submit (or don't)",
  },
};

export const spicyContent: Content = {
  hero: {
    title: "Gourmet in the Streets, Instant Noodles in the Sheets",
    subtitle: "My love life is like my bank account: empty and full of disappointment.",
    button: "Slide Into My DMs",
  },
  about: {
    p1: "Major in Napping, minor in disappointing my parents.",
    p2: "My follower count is longer than my list of accomplishments.",
    p3: "Looking for a partner who can handle my indecisiveness.",
  },
  skills: [
    { name: "Ignoring Problems", value: 110, fill: "hsl(var(--chart-1))" },
    { name: "Forgetting to Reply", value: 90, fill: "hsl(var(--chart-2))" },
    { name: "Surviving on 3 Hours of Sleep", value: 150, fill: "hsl(var(--chart-3))" },
    { name: "Finding 'The One' (Remote)", value: 100, fill: "hsl(var(--chart-4))" },
  ],
  achievements: {
    title: "Spicy Achievements",
    items: [
      "Successfully assembled IKEA furniture after only 3 mental breakdowns.",
      "Kept a plant alive for a whole week. Once.",
      "My social media presence is more curated than my life.",
    ],
  },
  experience: {
    title: "Questionable Experience",
    items: [
      { year: "2015-2018", title: "Senior Excuse Maker", company: "Chaos Corp" },
      { year: "2019-2021", title: "Chief of Procrastination", company: "Tomorrow Never Dies LLC" },
      { year: "2022-Present", title: "Professional Meme Curator", company: "The Scroll Hole" },
    ],
  },
  testimonials: {
    title: "Questionable Testimonials",
    items: [
      { author: "His Ex", role: "Survivor", text: "He said he'd change. The only thing he changed was the WiFi password.", avatar: "https://images.unsplash.com/photo-1592621385612-4d7129426394?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtb218ZW58MHx8fHwxNzU3MTY0MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
      { author: "A Rubber Duck", role: "Debugging Partner", text: "He explains his problems to me. I've never been more confident in my own silence.", avatar: "https://picsum.photos/seed/duck/128/128" },
      { author: "Job Recruiter", role: "Talent... Seeker?", text: "His resume is creative, I'll give him that. It's a masterclass in fiction.", avatar: "https://picsum.photos/seed/recruiter/128/128" },
    ],
  },
  talkWithPratham: {
    title: "Talk with Pratham (Spicy)",
    subtitle: "Warning: may contain traces of truth and a whole lot of sass.",
    placeholder: "Don't be gentle...",
  },
  contact: {
    title: "Slide In",
    caption: "If you've got a problem, yo, I'll solve it... maybe.",
    options: [
      { id: "help", label: "Send help (and snacks)." },
      { id: "collab", label: "Let's collaborate on something we'll abandon." },
      { id: "bug", label: "Report a bug in my personality." },
    ],
    button: "Send It",
  },
};
