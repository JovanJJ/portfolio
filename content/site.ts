import en from "./en.json";
import sr from "./sr.json";
import type { ProjectId } from "./projects";

export const copy = { en, sr }.en;
export const site: {
  github: string;
  linkedin: string | null;
  publicEmail: string | null;
  url: string | null;
  projects: Partial<Record<ProjectId, { demo?: string; source?: string }>>;
} = {
  github: "https://github.com/JovanJJ",
  linkedin: "https://www.linkedin.com/in/jovan-jovanovi%C4%87-456b2439a/",
  publicEmail: "jovanovicjovan796@gmail.com",
  url: null,
  projects: {
    "hvac-saas": { source: "https://github.com/JovanJJ/hvac-saas" },
    "velika-morava": { source: "https://github.com/JovanJJ/morava-fashion" },
    "local-restaurant": { demo: "https://local-restaurant-brown.vercel.app/en" },
    "single-product": { demo: "https://jj-store-hoodie.vercel.app/" },
    "soundproof-creations": { demo: "https://soundproof-decoration.vercel.app/" },
    "monitor-invoice": { demo: "https://monitor-invoice.vercel.app/" },
  },
};
