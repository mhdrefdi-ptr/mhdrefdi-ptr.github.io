import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({ pattern: "**/*.toml", base: "./src/data/work" }),
  schema: z.object({
    projects: z.array(
      z.object({
        year: z.string(),
        name: z.string(),
        tags: z.array(z.string()),
        image: z.string().optional(),
        link: z.string().optional()
      })
    )
  })
});

export const collections = { work };
