export const projectIds = [
  "hvac-saas", "velika-morava", "local-restaurant", "single-product",
  "soundproof-creations", "monitor-invoice",
] as const;

export type ProjectId = (typeof projectIds)[number];

export const technologies: Record<ProjectId, readonly string[]> = {
  "hvac-saas": ["Next.js App Router", "TypeScript", "PostgreSQL", "Supabase", "Docker"],
  "velika-morava": ["WordPress", "WooCommerce", "PHP", "JavaScript", "Tailwind CSS"],
  "local-restaurant": ["Next.js", "Framer Motion", "PostgreSQL", "Tailwind CSS"],
  "single-product": ["Next.js Server Actions", "Stripe API", "Webhooks", "PostgreSQL", "REST API"],
  "soundproof-creations": ["Next.js", "PostgreSQL", "Server Actions", "REST API"],
  "monitor-invoice": ["React", "Next.js Server Actions", "NextAuth", "MongoDB", "REST API", "Gmail"],
};
