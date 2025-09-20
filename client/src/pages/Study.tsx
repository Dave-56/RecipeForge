import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, NotebookPen, Book, ChevronRight } from "lucide-react";
import ScriptureViewer from "@/components/ScriptureViewer";
import StudyPanel from "@/components/StudyPanel";
import { useAppStore } from "@/lib/store";
import { johnChapter3, books } from "@/lib/fixtures";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

interface StudyProps {
  bookName: string;
  chapterNumber: string;
}

export default function Study({ bookName, chapterNumber }: StudyProps) {
  const { studyPanelOpen, setStudyPanelOpen, setCurrentBook, setCurrentChapter } = useAppStore();
  const [, setLocation] = useLocation();

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  const chapter = parseInt(chapterNumber);

  useEffect(() => {
    if (book) {
      setCurrentBook(book.name);
      setCurrentChapter(chapter);
    }
  }, [book, chapter, setCurrentBook, setCurrentChapter]);

  if (!book || isNaN(chapter) || chapter < 1 || chapter > book.chapters) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Chapter not found</h1>
          <Button onClick={() => setLocation('/')}>
            Return Home
          </Button>
        </div>
      </div>
    );
  }

  const handleNotesClick = () => {
    setLocation('/notes');
  };

  const handleBackToChapters = () => {
    setLocation(`/book/${book.name}`);
  };

  const handleCloseStudy = () => {
    setStudyPanelOpen(false);
  };

  // For now, we'll use the mock data. In a real app, this would load the actual chapter
  const chapterData = bookName.toLowerCase() === 'john' && chapter === 3 ? johnChapter3 : {
    book: book.name,
    chapter: chapter,
    verses: [
      { n: 1, text: `This is ${book.name} chapter ${chapter}, verse 1. (Mock data - only John 3 is fully implemented)` },
      { n: 2, text: `This is ${book.name} chapter ${chapter}, verse 2. (Mock data - only John 3 is fully implemented)` },
    ]
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleBackToChapters}
            data-testid="button-back-chapters"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Chapters
          </Button>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Book className="h-4 w-4" />
            <span>{book.name}</span>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">Chapter {chapter}</span>
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleNotesClick}
          data-testid="button-notes"
          className="flex items-center gap-2"
        >
          <NotebookPen className="h-4 w-4" />
          Notes
        </Button>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Scripture Viewer */}
        <div className={cn(
          "transition-all duration-300",
          studyPanelOpen ? "w-1/2" : "w-full"
        )}>
          <ScriptureViewer chapter={chapterData} />
        </div>
        
        {/* Study Panel */}
        {studyPanelOpen && (
          <div className="w-1/2 border-l">
            <StudyPanel 
              isOpen={studyPanelOpen} 
              onClose={handleCloseStudy}
            />
          </div>
        )}
      </div>
    </div>
  );
}