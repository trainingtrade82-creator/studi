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
    { name: "Overthinking", value: 150, fill: "hsl(var(--chart-2))" },
    { name: "Remembering Deadlines", value: 0, fill: "hsl(var(--chart-3))" },
    { name: "Searching 'life hacks' at 2am", value: 120, fill: "hsl(var(--chart-4))" },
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
    title: "Testimonials",
    items: [
      { author: "Childhood Friend", role: "Official Hype Man", text: "He's the sweetest... probably because he's 90% sugar from all the candy he eats instead of real food.", avatar: "/avatars/mom.png" },
      { author: "Grandma", role: "No. 1 Fan", text: "Such a handsome and kind boy. He always remembers to call... when he needs something.", avatar: "/avatars/teacher.png" },
      { author: "The Barista", role: "Caffeine Supplier", text: "He has so much potential! And he orders the most complicated drinks, so he's definitely... creative.", avatar: "/avatars/friend.png" },
    ],
  },
  roastGenerator: {
    title: "Get Your Personalized Roast",
    subtitle: "Think you're special? Let our AI be the judge.",
    placeholder: "List your 'amazing' skills and experiences here...",
    button: "Roast Me",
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
      { author: "My Therapist", role: "Professional Listener", text: "He's a textbook case of 'he's got a great personality.' We're making... progress.", avatar: "/avatars/ex.png" },
      { author: "His Dating Profile", role: "Professional Liar", text: "'6ft tall and loves long walks on the beach.' He's 5'8\" and the only walking he does is to the fridge.", avatar: "/avatars/duck.png" },
      { author: "His Self-Control", role: "On Vacation", text: "I don't know him. I've never seen that man in my life. Please stop calling me.", avatar: "/avatars/recruiter.png" },
    ],
  },
  roastGenerator: {
    title: "AI Roast (Extra Spicy)",
    subtitle: "You've got guts. Or you're just clueless. Let's find out.",
    placeholder: "Tell me your life's 'achievements'. I need a good laugh.",
    button: "Burn Me",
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
