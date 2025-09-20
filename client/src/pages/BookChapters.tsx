import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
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


  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleBackHome}
                data-testid="button-back-home"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                All Books
              </Button>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">{book.name}</h1>
                <p className="text-sm text-muted-foreground">
                  {book.chapters} {book.chapters === 1 ? 'chapter' : 'chapters'} available
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">Ready to study?</p>
              <p className="text-xs text-muted-foreground">Select a chapter to begin</p>
            </div>
          </div>
          
          <ChapterGrid 
            bookName={book.name}
            totalChapters={book.chapters}
            onChapterSelect={handleChapterSelect}
          />
        </div>
      </div>
    </div>
  );
}