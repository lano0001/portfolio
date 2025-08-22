export type Skill = { name: string; level: number };

export const categories = [
  {
    key: "frontend",
    title: "Frontend",
    items: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 92 },
      { name: "Tailwind CSS", level: 92 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 50 },
      { name: "React", level: 80 },
      { name: "Next.js", level: 65 },
      { name: "React-native", level: 75 },
      { name: "Storybook", level: 40 },
    ],
  },
  {
    key: "backend",
    title: "Backend",
    items: [
      { name: "Node.js", level: 70 },
      { name: "Express", level: 50 },
      { name: "API", level: 50 },
      { name: "MongoDB", level: 45 },
      { name: "Supabase", level: 70 },
      { name: "MYSQL", level: 30 },
      { name: "Mailchimp - Email service", level: 40 },
      { name: "Authentication", level: 30 },
      { name: "Unreal Engine ", level: 10 },
    ],
  },
  {
    key: "other",
    title: "Andre værktøjer",
    items: [
      { name: "Git / GitHub", level: 85 },
      { name: "Figma", level: 35 },
      { name: "Adobe creative cloud", level: 20 },
      { name: "SEO", level: 45 },
      { name: "Testing", level: 60 },
      { name: "Vercel", level: 70 },
      { name: "Netlify", level: 50 },
      { name: "ChatGPT", level: 55 },
    ],
  },
] as const;

export const scrolly = [
  {
    key: "intro",
    title: "Kompetencer",
    text: "Et hurtigt overblik over mine vigtigste kompetencer. Scroll ned – teksten her til venstre skifter, mens du bevæger dig gennem kategorierne.",
  },
  {
    key: "frontend",
    title: "Frontend",
    text: "Jeg bygger tilgængelige, hurtige UI’er i React/Next.js med Tailwind. Jeg tænker i komponenter, tilstand og animationer.",
  },
  {
    key: "backend",
    title: "Backend",
    text: "Jeg kan sætte et API op i Node/Express og modellere data med SQL eller NOSQL",
  },
  {
    key: "other",
    title: "Andre værktøjer",
    text: "Git til samarbejde, Figma til design-handoff og SEO/performance som en fast del af min proces.",
  },
] as const;

export type StepKey = (typeof scrolly)[number]["key"];
