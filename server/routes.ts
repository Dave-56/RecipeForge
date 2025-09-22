import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNoteSchema, insertStudySessionSchema, chatThreadSchema } from "@shared/schema";
import { z } from "zod";
import { setupGoogleAuth, isAuthenticated } from "./googleAuth";
import { llmExplain, llmAnswer, llmSummarize } from "./llmService";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  setupGoogleAuth(app);

  // Notes API
  app.get("/api/notes", isAuthenticated, async (req, res) => {
    try {
      const notes = await storage.getNotes();
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });

  app.get("/api/notes/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const note = await storage.getNote(id);
      if (!note) {
        res.status(404).json({ error: "Note not found" });
        return;
      }
      res.json(note);
    } catch (error) {
      console.error("Error fetching note:", error);
      res.status(500).json({ error: "Failed to fetch note" });
    }
  });

  app.post("/api/notes", isAuthenticated, async (req, res) => {
    try {
      const noteData = insertNoteSchema.parse(req.body);
      const note = await storage.createNote(noteData);
      res.status(201).json(note);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid note data", details: error.errors });
      } else {
        console.error("Error creating note:", error);
        res.status(500).json({ error: "Failed to create note" });
      }
    }
  });

  app.patch("/api/notes/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = insertNoteSchema.partial().parse(req.body);
      const note = await storage.updateNote(id, updateData);
      if (!note) {
        res.status(404).json({ error: "Note not found" });
        return;
      }
      res.json(note);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid note data", details: error.errors });
      } else {
        console.error("Error updating note:", error);
        res.status(500).json({ error: "Failed to update note" });
      }
    }
  });

  app.delete("/api/notes/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteNote(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting note:", error);
      res.status(500).json({ error: "Failed to delete note" });
    }
  });

  // Study Sessions API
  app.get("/api/study-sessions/by-ref/:ref", isAuthenticated, async (req, res) => {
    try {
      const { ref } = req.params;
      const session = await storage.getStudySessionByRef(ref);
      if (!session) {
        res.status(404).json({ error: "Study session not found" });
        return;
      }
      res.json(session);
    } catch (error) {
      console.error("Error fetching study session:", error);
      res.status(500).json({ error: "Failed to fetch study session" });
    }
  });

  app.get("/api/study-sessions/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const session = await storage.getStudySession(id);
      if (!session) {
        res.status(404).json({ error: "Study session not found" });
        return;
      }
      res.json(session);
    } catch (error) {
      console.error("Error fetching study session:", error);
      res.status(500).json({ error: "Failed to fetch study session" });
    }
  });

  app.post("/api/study-sessions", isAuthenticated, async (req, res) => {
    try {
      const sessionData = insertStudySessionSchema.parse(req.body);
      const session = await storage.createStudySession(sessionData);
      res.status(201).json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid session data", details: error.errors });
      } else {
        console.error("Error creating study session:", error);
        res.status(500).json({ error: "Failed to create study session" });
      }
    }
  });

  app.patch("/api/study-sessions/:id", isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = insertStudySessionSchema.partial().parse(req.body);
      const session = await storage.updateStudySession(id, updateData);
      if (!session) {
        res.status(404).json({ error: "Study session not found" });
        return;
      }
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid session data", details: error.errors });
      } else {
        console.error("Error updating study session:", error);
        res.status(500).json({ error: "Failed to update study session" });
      }
    }
  });

  // AI/LLM API routes
  app.post("/api/ai/explain", isAuthenticated, async (req, res) => {
    try {
      const { ref, text } = z.object({
        ref: z.string(),
        text: z.string()
      }).parse(req.body);
      
      const explanation = await llmExplain(ref, text);
      res.json({ explanation });
    } catch (error) {
      console.error("Error in AI explain:", error);
      res.status(500).json({ error: "Failed to generate explanation" });
    }
  });

  app.post("/api/ai/answer", isAuthenticated, async (req, res) => {
    try {
      const { question, context } = z.object({
        question: z.string(),
        context: z.string()
      }).parse(req.body);
      
      const answer = await llmAnswer(question, context);
      res.json({ answer });
    } catch (error) {
      console.error("Error in AI answer:", error);
      res.status(500).json({ error: "Failed to generate answer" });
    }
  });

  app.post("/api/ai/summarize", isAuthenticated, async (req, res) => {
    try {
      const thread = chatThreadSchema.parse(req.body);
      const summary = await llmSummarize(thread);
      res.json(summary);
    } catch (error) {
      console.error("Error in AI summarize:", error);
      res.status(500).json({ error: "Failed to generate summary" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
