import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (required for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Database tables
export const notes = pgTable("notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  ref: text("ref").notNull(),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const studySessions = pgTable("study_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ref: text("ref").notNull(),
  book: text("book").notNull(),
  chapter: integer("chapter").notNull(),
  startVerse: integer("start_verse").notNull(),
  endVerse: integer("end_verse").notNull(),
  chatTurns: jsonb("chat_turns").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Insert schemas
export const insertNoteSchema = createInsertSchema(notes).omit({
  id: true,
  createdAt: true,
});

export const insertStudySessionSchema = createInsertSchema(studySessions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

// Types
export type Note = typeof notes.$inferSelect;
export type InsertNote = z.infer<typeof insertNoteSchema>;
export type StudySession = typeof studySessions.$inferSelect;
export type InsertStudySession = z.infer<typeof insertStudySessionSchema>;
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;

// Frontend types (kept for compatibility)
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

export type Verse = z.infer<typeof verseSchema>;
export type Chapter = z.infer<typeof chapterSchema>;
export type ChatTurn = z.infer<typeof chatTurnSchema>;
export type Selection = z.infer<typeof selectionSchema>;
export type ChatThread = z.infer<typeof chatThreadSchema>;

// Book list type
export type Book = {
  name: string;
  chapters: number;
};