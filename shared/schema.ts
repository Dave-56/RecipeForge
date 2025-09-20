import { z } from "zod";

// Bible Study App Types
export const verseSchema = z.object({
  n: z.number(),
  text: z.string(),
});

export const chapterSchema = z.object({
  book: z.string(),
  chapter: z.number(),
  verses: z.array(verseSchema),
});

export const chatTurnSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant", "system"]),
  content: z.string(),
  createdAt: z.number(),
});

export const selectionSchema = z.object({
  book: z.string(),
  chapter: z.number(),
  start: z.number(),
  end: z.number(),
});

export const chatThreadSchema = z.object({
  id: z.string(),
  ref: z.string(),
  selectedVerses: selectionSchema,
  turns: z.array(chatTurnSchema),
});

export const noteSchema = z.object({
  id: z.string(),
  title: z.string(),
  ref: z.string(),
  body: z.string(),
  createdAt: z.number(),
});

export type Verse = z.infer<typeof verseSchema>;
export type Chapter = z.infer<typeof chapterSchema>;
export type ChatTurn = z.infer<typeof chatTurnSchema>;
export type Selection = z.infer<typeof selectionSchema>;
export type ChatThread = z.infer<typeof chatThreadSchema>;
export type Note = z.infer<typeof noteSchema>;

// Book list type
export type Book = {
  name: string;
  chapters: number;
};