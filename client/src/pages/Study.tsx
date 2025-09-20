import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, NotebookPen, Book, ChevronRight } from "lucide-react";
import ScriptureViewer from "@/components/ScriptureViewer";
import StudyPanel from "@/components/StudyPanel";
import { useAppStore } from "@/lib/store";
import { books } from "@/lib/fixtures";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";
import { bibleService } from "@/lib/bibleService";
import { Chapter } from "@shared/schema";

interface StudyProps {
  bookName: string;
  chapterNumber: string;
}

export default function Study({ bookName, chapterNumber }: StudyProps) {
  const { studyPanelOpen, setStudyPanelOpen, setCurrentBook, setCurrentChapter } = useAppStore();
  const [, setLocation] = useLocation();
  const [chapterData, setChapterData] = useState<Chapter | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  const chapter = parseInt(chapterNumber);

  useEffect(() => {
    if (book) {
      setCurrentBook(book.name);
      setCurrentChapter(chapter);
    }
  }, [book, chapter, setCurrentBook, setCurrentChapter]);

  // Load chapter data from Bible API
  useEffect(() => {
    if (!book) return;

    const abortController = new AbortController();
    let isCurrent = true;

    const loadChapter = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const data = await bibleService.fetchChapter(book.name, chapter, abortController.signal);
        if (isCurrent) {
          setChapterData(data);
        }
      } catch (err) {
        if (isCurrent && err instanceof Error && err.name !== 'AbortError') {
          setError(`Failed to load ${book.name} ${chapter}. Please try again.`);
          console.error('Error loading chapter:', err);
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    };

    loadChapter();

    return () => {
      isCurrent = false;
      abortController.abort();
    };
  }, [book, chapter]);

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Loading {book.name} {chapter}...</h1>
          <p className="text-muted-foreground">Fetching scripture content</p>
        </div>
      </div>
    );
  }

  const handleRetry = () => {
    if (book) {
      setError(null);
      setIsLoading(true);
      // Trigger the useEffect to retry loading
      setCurrentChapter(chapter + 1);
      setTimeout(() => setCurrentChapter(chapter), 0);
    }
  };

  if (error || (!chapterData && !isLoading)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Error Loading Chapter</h1>
          <p className="text-muted-foreground mb-4">{error || 'Chapter content not found'}</p>
          <div className="space-x-2">
            <Button onClick={handleRetry}>
              Try Again
            </Button>
            <Button variant="outline" onClick={() => setLocation(`/book/${book?.name}`)}>
              Back to Chapters
            </Button>
            <Button variant="outline" onClick={() => setLocation('/')}>
              Return Home
            </Button>
          </div>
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