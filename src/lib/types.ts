export type Content = {
  hero: {
    title: string;
    subtitle: string;
    button: string;
  };
  about: {
    p1: string;
    p2: string;
    p3: string;
  };
  skills: {
    name: string;
    value: number;
    fill: string;
  }[];
  achievements: {
    title: string;
    items: string[];
  };
  experience: {
    title: string;
    items: {
      year: string;
      title: string;
      company: string;
    }[];
  };
  testimonials: {
    title: string;
    items: {
      author: string;
      role: string;
      text: string;
      avatar: string;
    }[];
  };
  roastGenerator: {
    title: string;
    subtitle: string;
    placeholder: string;
    button: string;
  };
  contact: {
    title: string;
    caption: string;
    options: { id: string; label: string }[];
    button: string;
  };
};
