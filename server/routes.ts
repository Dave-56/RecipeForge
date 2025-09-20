import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertNoteSchema, insertStudySessionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Notes API
  app.get("/api/notes", async (req, res) => {
    try {
      const notes = await storage.getNotes();
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });

  app.post("/api/notes", async (req, res) => {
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

  app.delete("/api/notes/:id", async (req, res) => {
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
  app.get("/api/study-sessions/:ref", async (req, res) => {
    try {
      const { ref } = req.params;
      const session = await storage.getStudySession(ref);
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

  app.post("/api/study-sessions", async (req, res) => {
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

  app.put("/api/study-sessions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = insertStudySessionSchema.partial().parse(req.body);
      const session = await storage.updateStudySession(id, updateData);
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

  const httpServer = createServer(app);

  return httpServer;
}
