import { Note, StudySession, InsertNote, InsertStudySession } from "@shared/schema";

const API_BASE = '/api';

// API client for notes
export const notesApi = {
  async getAll(): Promise<Note[]> {
    const response = await fetch(`${API_BASE}/notes`);
    if (!response.ok) {
      throw new Error('Failed to fetch notes');
    }
    return response.json();
  },

  async getById(id: string): Promise<Note> {
    const response = await fetch(`${API_BASE}/notes/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch note');
    }
    return response.json();
  },

  async create(note: InsertNote): Promise<Note> {
    const response = await fetch(`${API_BASE}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(note),
    });
    if (!response.ok) {
      throw new Error('Failed to create note');
    }
    return response.json();
  },

  async update(id: string, note: Partial<InsertNote>): Promise<Note> {
    const response = await fetch(`${API_BASE}/notes/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(note),
    });
    if (!response.ok) {
      throw new Error('Failed to update note');
    }
    return response.json();
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/notes/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete note');
    }
  },
};

// API client for study sessions
export const studySessionsApi = {
  async getById(id: string): Promise<StudySession> {
    const response = await fetch(`${API_BASE}/study-sessions/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch study session');
    }
    return response.json();
  },

  async getByRef(ref: string): Promise<StudySession | null> {
    const response = await fetch(`${API_BASE}/study-sessions/by-ref/${ref}`);
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error('Failed to fetch study session');
    }
    return response.json();
  },

  async create(session: InsertStudySession): Promise<StudySession> {
    const response = await fetch(`${API_BASE}/study-sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(session),
    });
    if (!response.ok) {
      throw new Error('Failed to create study session');
    }
    return response.json();
  },

  async update(id: string, session: Partial<InsertStudySession>): Promise<StudySession> {
    const response = await fetch(`${API_BASE}/study-sessions/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(session),
    });
    if (!response.ok) {
      throw new Error('Failed to update study session');
    }
    return response.json();
  },
};