import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const tumblrCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/tumblr" }),
    schema: z.object({
        title: z.optional(z.string()),
        pubDate: z.optional(z.date()),
        tags: z.optional(z.array(z.string())),
    }),
});

export const collections = {
    tumblr: tumblrCollection,
};
