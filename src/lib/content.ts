import type { Content } from './types';

export const standardContent: Content = {
  hero: {
    title: "Future Billionaire (Still Asking for Pocket Money)",
    subtitle: "Full-time Student, Part-time Disappointment",
    button: "Hire Me (I'll fail for you too)",
  },
  about: {
    p1: "Currently studying how to avoid responsibilities.",
    p2: "Single since birth, loyal only to assignments.",
    p3: "Special talent: turning 5-minute homework into 5-day stress.",
  },
  skills: [
    { name: "Procrastination", value: 200, fill: "hsl(var(--chart-1))" },
    { name: "Passing Exams", value: 50, fill: "hsl(var(--chart-2))" },
    { name: "Remembering Deadlines", value: 0, fill: "hsl(var(--chart-3))" },
    { name: "Searching 'exam hacks' at 2am", value: 120, fill: "hsl(var(--chart-4))" },
  ],
  achievements: {
    title: "Achievements",
    items: [
      "Completed 4 assignments the night before submission.",
      "Watched 10 lectures in 2x speed, understood nothing.",
      "Still single despite free WiFi and unlimited memes.",
    ],
  },
  experience: {
    title: "Experience",
    items: [
      { year: "2015–2018", title: "Professional Last-Bencher", company: "School of Hard Knocks" },
      { year: "2019–2021", title: "Intern at Copy-Paste University", company: "Ctrl+C, Ctrl+V Inc." },
      { year: "2022–Present", title: "Researcher of Exam Leaks", company: "Top Secret Agency" },
    ],
  },
  testimonials: {
    title: "Testimonials",
    items: [
      { author: "Mom", role: "Chief Financial Officer", text: "Still waiting for him to graduate AND get a girlfriend.", avatar: "/avatars/mom.png" },
      { author: "Teacher", role: "Head of Patience Dept.", text: "If excuses were marks, he'd be a topper.", avatar: "/avatars/teacher.png" },
      { author: "Best Friend", role: "Partner in Crime", text: "The king of 'Bro, send notes.'", avatar: "/avatars/friend.png" },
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
    caption: "For academic collaborations, please don’t.",
    options: [
      { id: "leaks", label: "Send me leaked papers." },
      { id: "hire", label: "Hire me for group projects (I'll do nothing)." },
      { id: "single", label: "Apply here if you're single too." },
    ],
    button: "Submit (or don't)",
  },
};

export const spicyContent: Content = {
  hero: {
    title: "Spreadsheets in the Streets, Wild Sheets in the... Bed",
    subtitle: "My love life is like my code: full of bugs and only works when I'm desperate.",
    button: "Slide Into My DMs",
  },
  about: {
    p1: "Major in Computer Science, minor in disappointing my parents.",
    p2: "My commit history is longer than my dating history.",
    p3: "Looking for a partner who can handle my merge conflicts.",
  },
  skills: [
    { name: "Debugging My Life", value: 10, fill: "hsl(var(--chart-1))" },
    { name: "Forgetting to Push", value: 90, fill: "hsl(var(--chart-2))" },
    { name: "Surviving on 3 Hours of Sleep", value: 150, fill: "hsl(var(--chart-3))" },
    { name: "Finding 'The One' (Semicolon)", value: 100, fill: "hsl(var(--chart-4))" },
  ],
  achievements: {
    title: "Spicy Achievements",
    items: [
      "Successfully deployed a 'Hello World' app after 3 days.",
      "Wrote a function that actually worked on the first try. Once.",
      "My GitHub contribution graph is greener than my diet.",
    ],
  },
  experience: {
    title: "Questionable Experience",
    items: [
      { year: "2015-2018", title: "Senior Bug Creator", company: "Chaos Corp" },
      { year: "2019-2021", title: "Chief of Procrastination", company: "Tomorrow Never Dies LLC" },
      { year: "2022-Present", title: "Professional Stack Overflow Explorer", company: "The Copy Shop" },
    ],
  },
  testimonials: {
    title: "Questionable Testimonials",
    items: [
      { author: "Ex-Project Partner", role: "Survivor", text: "He said he'd handle the backend. He did... by disappearing.", avatar: "/avatars/ex.png" },
      { author: "My Rubber Duck", role: "Silent Confidante", text: "...", avatar: "/avatars/duck.png" },
      { author: "Recruiter", role: "Dream Crusher", text: "He listed 'breathing' as a skill. It wasn't even consistent.", avatar: "/avatars/recruiter.png" },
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
