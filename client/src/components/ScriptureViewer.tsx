import { useState, useEffect } from "react";
import { Chapter, Selection } from "@shared/schema";
import { useAppStore } from "@/lib/store";
import { formatRef, createThreadId } from "@/lib/ref";
import { aiExplain } from "@/lib/aiAPI";
import Verse from "./Verse";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

interface ScriptureViewerProps {
  chapter: Chapter;
}

export default function ScriptureViewer({ chapter }: ScriptureViewerProps) {
  const { selection, setSelection, addThread, updateThread, setStudyPanelOpen } = useAppStore();
  const [selectedVerses, setSelectedVerses] = useState<Set<number>>(new Set());
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragPreview, setDragPreview] = useState<Set<number>>(new Set());

  const finalizeSelection = async (finalPreview: Set<number>) => {
    if (finalPreview.size > 0) {
      // Finalize selection
      setSelectedVerses(new Set(finalPreview));
      
      // Create selection data and thread
      const verseNumbers = Array.from(finalPreview).sort((a, b) => a - b);
      const selectionData: Selection = {
        book: chapter.book,
        chapter: chapter.chapter,
        start: verseNumbers[0],
        end: verseNumbers[verseNumbers.length - 1],
      };
      
      setSelection(selectionData);
      
      // Auto-create thread with loading state
      const threadId = createThreadId(selectionData);
      const ref = formatRef(selectionData);
      const selectedText = verseNumbers
        .map(n => chapter.verses.find(v => v.n === n)?.text)
        .filter(Boolean)
        .join(' ');
      
      // Create thread immediately with loading message
      const baseTime = Date.now();
      const initialThread = {
        id: threadId,
        ref,
        selectedVerses: selectionData,
        turns: [
          {
            id: 'system-1',
            role: 'system' as const,
            content: `Selected text: ${selectedText}`,
            createdAt: baseTime,
          },
          {
            id: 'assistant-loading',
            role: 'assistant' as const,
            content: 'Loading explanation...',
            createdAt: baseTime + 1,
          },
        ],
      };
      
      // Add thread immediately so StudyPanel shows up
      addThread(initialThread);
      
      // Generate explanation in background
      try {
        const explanationChunks = await aiExplain(ref, selectedText);
        const explanation = explanationChunks.join('');
        
        // Update thread with actual explanation
        const updatedThread = {
          ...initialThread,
          turns: [
            initialThread.turns[0], // Keep system message
            {
              id: 'assistant-1',
              role: 'assistant' as const,
              content: explanation,
              createdAt: baseTime + 3,
            },
          ],
        };
        
        updateThread(threadId, updatedThread);
      } catch (error) {
        console.error('Error generating explanation:', error);
        // Update with fallback message
        const fallbackThread = {
          ...initialThread,
          turns: [
            initialThread.turns[0], // Keep system message
            {
              id: 'assistant-error',
              role: 'assistant' as const,
              content: 'This passage contains profound spiritual truths that speak to the human condition and our relationship with God. The wisdom found here has guided believers for generations and offers both comfort and challenge to those who study it carefully.',
              createdAt: baseTime + 3,
            },
          ],
        };
        
        updateThread(threadId, fallbackThread);
      }
    }
  };

  const handleMouseDown = (verseNumber: number) => {
    setIsDragging(true);
    setDragStart(verseNumber);
    setDragPreview(new Set([verseNumber]));
  };

  const handleMouseEnter = (verseNumber: number) => {
    if (isDragging && dragStart !== null) {
      const start = Math.min(dragStart, verseNumber);
      const end = Math.max(dragStart, verseNumber);
      const preview = new Set<number>();
      for (let i = start; i <= end; i++) {
        preview.add(i);
      }
      setDragPreview(preview);
    }
  };

  const handleMouseUp = (verseNumber: number) => {
    if (isDragging && dragStart !== null) {
      // Build final selection range
      const start = Math.min(dragStart, verseNumber);
      const end = Math.max(dragStart, verseNumber);
      const finalSelection = new Set<number>();
      for (let i = start; i <= end; i++) {
        finalSelection.add(i);
      }
      
      finalizeSelection(finalSelection);
    }
    
    // Reset drag state
    setIsDragging(false);
    setDragStart(null);
    setDragPreview(new Set());
  };

  const handleVerseClick = async (verseNumber: number) => {
    // Single click selection (only if not dragging)
    if (!isDragging) {
      const newSelection = new Set([verseNumber]);
      setSelectedVerses(newSelection);
      
      const selectionData: Selection = {
        book: chapter.book,
        chapter: chapter.chapter,
        start: verseNumber,
        end: verseNumber,
      };
      
      setSelection(selectionData);
      
      // Auto-create thread with loading state
      const threadId = createThreadId(selectionData);
      const ref = formatRef(selectionData);
      const selectedText = chapter.verses.find(v => v.n === verseNumber)?.text || '';
      
      // Create thread immediately with loading message
      const baseTime = Date.now();
      const initialThread = {
        id: threadId,
        ref,
        selectedVerses: selectionData,
        turns: [
          {
            id: 'system-1',
            role: 'system' as const,
            content: `Selected text: ${selectedText}`,
            createdAt: baseTime,
          },
          {
            id: 'assistant-loading',
            role: 'assistant' as const,
            content: 'Loading explanation...',
            createdAt: baseTime + 1,
          },
        ],
      };
      
      // Add thread immediately so StudyPanel shows up
      addThread(initialThread);
      
      // Generate explanation in background
      try {
        const explanationChunks = await aiExplain(ref, selectedText);
        const explanation = explanationChunks.join('');
        
        // Update thread with actual explanation
        const updatedThread = {
          ...initialThread,
          turns: [
            initialThread.turns[0], // Keep system message
            {
              id: 'assistant-1',
              role: 'assistant' as const,
              content: explanation,
              createdAt: baseTime + 3,
            },
          ],
        };
        
        updateThread(threadId, updatedThread);
      } catch (error) {
        console.error('Error generating explanation:', error);
        // Update with fallback message
        const fallbackThread = {
          ...initialThread,
          turns: [
            initialThread.turns[0], // Keep system message
            {
              id: 'assistant-error',
              role: 'assistant' as const,
              content: 'This passage contains profound spiritual truths that speak to the human condition and our relationship with God. The wisdom found here has guided believers for generations and offers both comfort and challenge to those who study it carefully.',
              createdAt: baseTime + 3,
            },
          ],
        };
        
        updateThread(threadId, fallbackThread);
      }
    }
  };

  useEffect(() => {
    if (selection && 
        selection.book === chapter.book && 
        selection.chapter === chapter.chapter) {
      const verses = new Set<number>();
      for (let i = selection.start; i <= selection.end; i++) {
        verses.add(i);
      }
      setSelectedVerses(verses);
    } else {
      setSelectedVerses(new Set());
    }
  }, [selection, chapter]);

  // Add global mouse up handler for drag selection
  useEffect(() => {
    if (isDragging) {
      const handleGlobalMouseUp = () => {
        // Use current dragPreview state when mouse is released outside verses
        if (dragPreview.size > 0) {
          finalizeSelection(dragPreview);
        }
        
        // Reset drag state
        setIsDragging(false);
        setDragStart(null);
        setDragPreview(new Set());
      };
      document.addEventListener('mouseup', handleGlobalMouseUp);
      return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
    }
  }, [isDragging, dragPreview]);

  const hasSelection = selectedVerses.size > 0;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div>
          <h2 className="text-xl font-semibold">{chapter.book} {chapter.chapter}</h2>
          <p className="text-sm text-muted-foreground">King James Version</p>
        </div>
        
        {hasSelection && (
          <Button 
            size="sm" 
            variant="outline" 
            onClick={() => setStudyPanelOpen(true)}
            data-testid="button-open-study"
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Study Selected
          </Button>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto" style={{ userSelect: isDragging ? 'none' : 'auto' }}>
        <div className="max-w-3xl mx-auto py-8 px-4">
          <div className="space-y-1">
            {chapter.verses.map((verse) => {
              const isSelected = selectedVerses.has(verse.n);
              const isPreview = isDragging && dragPreview.has(verse.n);
              return (
                <Verse
                  key={verse.n}
                  verse={verse}
                  isSelected={isSelected}
                  isPreview={isPreview}
                  onMouseDown={handleMouseDown}
                  onMouseEnter={handleMouseEnter}
                  onMouseUp={handleMouseUp}
                  onClick={handleVerseClick}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}