import { z } from "zod";

// Zod schema for creating a post (input from client / API)
export const insertPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()).default([]),
  visibility: z.enum(["public", "private", "unlisted"]).default("public"),
  image: z.string().nullable().optional(),
  readTime: z.string().min(1, "Read time is required"),
});

// Full post as stored/returned by the backend
export const postSchema = insertPostSchema.extend({
  id: z.string(),
  createdAt: z.coerce.date(),
});

export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = z.infer<typeof postSchema>;
