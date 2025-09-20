import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChatThread, Note, Selection } from '@shared/schema';

interface AppState {
  // Navigation state
  currentBook: string;
  currentChapter: number;
  
  // Selection state
  selection: Selection | null;
  studyPanelOpen: boolean;
  
  // Chat threads and notes
  threads: Record<string, ChatThread>;
  notes: Note[];
  
  // Actions
  setCurrentBook: (book: string) => void;
  setCurrentChapter: (chapter: number) => void;
  setSelection: (selection: Selection | null) => void;
  setStudyPanelOpen: (open: boolean) => void;
  addThread: (thread: ChatThread) => void;
  updateThread: (threadId: string, thread: ChatThread) => void;
  addNote: (note: Note) => void;
  removeNote: (noteId: string) => void;
  clearSelection: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentBook: 'John',
      currentChapter: 3,
      selection: null,
      studyPanelOpen: false,
      threads: {},
      notes: [],
      
      // Actions
      setCurrentBook: (book) => set({ currentBook: book }),
      setCurrentChapter: (chapter) => set({ currentChapter: chapter }),
      setSelection: (selection) => set({ 
        selection,
        studyPanelOpen: selection !== null 
      }),
      setStudyPanelOpen: (open) => set({ studyPanelOpen: open }),
      addThread: (thread) => set((state) => ({
        threads: { ...state.threads, [thread.id]: thread }
      })),
      updateThread: (threadId, thread) => set((state) => ({
        threads: { ...state.threads, [threadId]: thread }
      })),
      addNote: (note) => set((state) => ({
        notes: [...state.notes, note]
      })),
      removeNote: (noteId) => set((state) => ({
        notes: state.notes.filter(n => n.id !== noteId)
      })),
      clearSelection: () => set({ 
        selection: null, 
        studyPanelOpen: false 
      }),
    }),
    {
      name: 'bible-study-storage',
      partialize: (state) => ({ 
        notes: state.notes,
        currentBook: state.currentBook,
        currentChapter: state.currentChapter 
      }),
    }
  )
);