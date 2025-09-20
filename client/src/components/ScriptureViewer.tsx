import { useState, useEffect } from "react";
import { Chapter, Selection } from "@shared/schema";
import { useAppStore } from "@/lib/store";
import { formatRef, createThreadId } from "@/lib/ref";
import { mockExplain } from "@/lib/mockAI";
import Verse from "./Verse";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

interface ScriptureViewerProps {
  chapter: Chapter;
}

export default function ScriptureViewer({ chapter }: ScriptureViewerProps) {
  const { selection, setSelection, addThread } = useAppStore();
  const [selectedVerses, setSelectedVerses] = useState<Set<number>>(new Set());

  const handleVerseSelect = (verseNumber: number, isShiftClick: boolean) => {
    let newSelection: Set<number>;

    if (isShiftClick && selectedVerses.size > 0) {
      // Range selection
      const existingNumbers = Array.from(selectedVerses).sort((a, b) => a - b);
      const start = Math.min(existingNumbers[0], verseNumber);
      const end = Math.max(existingNumbers[existingNumbers.length - 1], verseNumber);
      newSelection = new Set();
      for (let i = start; i <= end; i++) {
        newSelection.add(i);
      }
    } else {
      // Single selection or toggle
      newSelection = new Set();
      if (!selectedVerses.has(verseNumber)) {
        newSelection.add(verseNumber);
      }
    }

    setSelectedVerses(newSelection);

    if (newSelection.size > 0) {
      const verseNumbers = Array.from(newSelection).sort((a, b) => a - b);
      const selectionData: Selection = {
        book: chapter.book,
        chapter: chapter.chapter,
        start: verseNumbers[0],
        end: verseNumbers[verseNumbers.length - 1],
      };
      
      setSelection(selectionData);
      
      // Auto-create thread with explanation
      const threadId = createThreadId(selectionData);
      const ref = formatRef(selectionData);
      const selectedText = verseNumbers
        .map(n => chapter.verses.find(v => v.n === n)?.text)
        .filter(Boolean)
        .join(' ');
      
      const explanation = mockExplain(ref, selectedText).join('');
      
      const thread = {
        id: threadId,
        ref,
        selectedVerses: selectionData,
        turns: [
          {
            id: 'system-1',
            role: 'system' as const,
            content: `Selected text: ${selectedText}`,
            createdAt: Date.now(),
          },
          {
            id: 'assistant-1',
            role: 'assistant' as const,
            content: explanation,
            createdAt: Date.now() + 1,
          },
        ],
      };
      
      addThread(thread);
    } else {
      setSelection(null);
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

  const hasSelection = selectedVerses.size > 0;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div>
          <h2 className="text-xl font-semibold">{chapter.book} {chapter.chapter}</h2>
          <p className="text-sm text-muted-foreground">King James Version</p>
        </div>
        
        {hasSelection && (
          <Button size="sm" variant="outline" data-testid="button-open-study">
            <MessageSquare className="h-4 w-4 mr-2" />
            Study Selected
          </Button>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-2">
          {chapter.verses.map((verse) => (
            <Verse
              key={verse.n}
              verse={verse}
              isSelected={selectedVerses.has(verse.n)}
              onSelect={handleVerseSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}