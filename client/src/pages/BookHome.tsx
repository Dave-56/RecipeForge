import { Button } from "@/components/ui/button";
import { NotebookPen, Book } from "lucide-react";
import BookGrid from "@/components/BookGrid";
import { books } from "@/lib/fixtures";
import { useLocation } from "wouter";

export default function BookHome() {
  const [, setLocation] = useLocation();

  const handleBookSelect = (bookName: string) => {
    setLocation(`/book/${bookName}`);
  };

  const handleNotesClick = () => {
    setLocation('/notes');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Book className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">Study</h1>
            <p className="text-sm text-muted-foreground">AI Bible Study Partner</p>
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
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2">Select a Book</h2>
            <p className="text-muted-foreground">
              Choose a book of the Bible to begin your study
            </p>
          </div>
          
          <BookGrid books={books} onBookSelect={handleBookSelect} />
        </div>
      </main>
    </div>
  );
}