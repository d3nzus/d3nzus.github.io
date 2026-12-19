import type { Project } from "../types";

export const projects: Project[] = [
  {
    name: "better-clone",
    description: "An enhanced git clone workflow that automates setup steps for you",
    image: "/project-images/better-clone.gif",
    gitLink: "https://github.com/d3nzus/better-clone",
    tags: ["Rust"],
  },
  {
    name: "FiatLux",
    description: "A command-line tool that sets up new projects from reusable YAML blueprints.",
    image: "/project-images/fiatlux.png",
    gitLink: "https://github.com/d3nzus/fiatlux",
    tags: ["Rust"],
  },
  {
    name: "Framyr",
    description: "A programming language for building HTML pages from interface components.",
    image: "/project-images/framyr.png",
    pageLink: "https://framyr.vercel.app",
    gitLink: "https://github.com/Romyr05/cmsc124-Interpreter",
    tags: ["Rust"],
  },
  {
    name: "AniGuess",
    description: "An anime guessing game with multiple game modes, player accounts and leaderboards.",
    image: "/project-images/aniguess.png",
    gitLink: "https://github.com/dejely/Aniguess",
    pageLink: "https://aniguesser.vercel.app",
    tags: ["TypeScript", "React", "Vite", "Supabase", "Tailwind CSS"],
  },
  {
    name: "d3nzus.github.io",
    description: "My personal portfolio, where I share the projects I build and what I’m learning.",
    image: "/project-images/portfolio.jpg",
    gitLink: "https://github.com/d3nzus/d3nzus.github.io",
    pageLink: "https://d3nzus.github.io/",
    tags: ["TypeScript", "React", "Vite", "Tailwind CSS"],
  },
];
