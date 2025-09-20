import { notes, studySessions, type Note, type InsertNote, type StudySession, type InsertStudySession } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

// Storage interface for Bible study app
export interface IStorage {
  // Notes
  getNotes(): Promise<Note[]>;
  createNote(note: InsertNote): Promise<Note>;
  deleteNote(id: string): Promise<void>;
  
  // Study sessions
  getStudySession(ref: string): Promise<StudySession | undefined>;
  createStudySession(session: InsertStudySession): Promise<StudySession>;
  updateStudySession(id: string, session: Partial<InsertStudySession>): Promise<StudySession>;
}

export class DatabaseStorage implements IStorage {
  // Notes
  async getNotes(): Promise<Note[]> {
    return await db.select().from(notes).orderBy(desc(notes.createdAt));
  }

  async createNote(insertNote: InsertNote): Promise<Note> {
    const [note] = await db
      .insert(notes)
      .values(insertNote)
      .returning();
    return note;
  }

  async deleteNote(id: string): Promise<void> {
    await db.delete(notes).where(eq(notes.id, id));
  }

  // Study sessions
  async getStudySession(ref: string): Promise<StudySession | undefined> {
    const [session] = await db.select().from(studySessions).where(eq(studySessions.ref, ref));
    return session || undefined;
  }

  async createStudySession(insertSession: InsertStudySession): Promise<StudySession> {
    const [session] = await db
      .insert(studySessions)
      .values(insertSession)
      .returning();
    return session;
  }

  async updateStudySession(id: string, updateData: Partial<InsertStudySession>): Promise<StudySession> {
    const [session] = await db
      .update(studySessions)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(studySessions.id, id))
      .returning();
    return session;
  }
}

export const storage = new DatabaseStorage();
