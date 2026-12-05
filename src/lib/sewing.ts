import { z } from "zod";

// Shared contract for the Interest/Idea Form: the same fields and prefill text are used
// by the form itself and by every "request something similar" link across the site.
export const similarDescription = (name: string) =>
  `I’d like something similar to ${name} (or based on this design but with different colors/details).`;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(40),
  description: z.string().trim().min(1, "Please describe what you’d like made.").max(5000),
});

export const contactSearchSchema = z.object({
  description: z.string().max(5000).optional().catch(""),
});

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | OhSEWDear` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | OhSEWDear` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
