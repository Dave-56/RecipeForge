import { Button } from "@/components/ui/button";
import { ArrowLeft, NotebookPen } from "lucide-react";
import ChapterGrid from "@/components/ChapterGrid";
import { books } from "@/lib/fixtures";
import { useLocation } from "wouter";

interface BookChaptersProps {
  bookName: string;
}

export default function BookChapters({ bookName }: BookChaptersProps) {
  const [, setLocation] = useLocation();

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  
  if (!book) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Book not found</h1>
          <Button onClick={() => setLocation('/')}>
            Return Home
          </Button>
        </div>
      </div>
    );
  }

  const handleChapterSelect = (chapter: number) => {
    setLocation(`/study/${book.name}/${chapter}`);
  };

  const handleBackHome = () => {
    setLocation('/');
  };

  const handleNotesClick = () => {
    setLocation('/notes');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between p-6 border-b">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleBackHome}
            data-testid="button-back-home"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Books
          </Button>
          <div>
            <h1 className="text-2xl font-semibold">{book.name}</h1>
            <p className="text-sm text-muted-foreground">
              {book.chapters} {book.chapters === 1 ? 'chapter' : 'chapters'}
            </p>
          </div>
        </div>

        <Button 
          variant="ghost" 
          onClick={handleNotesClick}
          data-testid="button-notes"
          className="flex items-center gap-2"
        >
          <NotebookPen className="h-4 w-4" />
          Notes
        </Button>
      </header>

      <main className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2">Select a Chapter</h2>
            <p className="text-muted-foreground">
              Choose a chapter from {book.name} to begin studying
            </p>
          </div>
          
          <ChapterGrid 
            bookName={book.name}
            totalChapters={book.chapters}
            onChapterSelect={handleChapterSelect}
          />
        </div>
      </main>
    </div>
  );
}