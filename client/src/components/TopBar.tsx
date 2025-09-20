import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Book, NotebookPen } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { books } from "@/lib/fixtures";

interface TopBarProps {
  onNotesClick?: () => void;
}

export default function TopBar({ onNotesClick }: TopBarProps) {
  const { currentBook, currentChapter, setCurrentBook, setCurrentChapter } = useAppStore();

  const selectedBook = books.find(book => book.name === currentBook);
  const chapters = selectedBook ? Array.from({ length: selectedBook.chapters }, (_, i) => i + 1) : [];

  return (
    <header className="flex items-center justify-between p-4 border-b bg-background">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Book className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">Study</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Select value={currentBook} onValueChange={setCurrentBook}>
            <SelectTrigger className="w-32" data-testid="select-book">
              <SelectValue placeholder="Book" />
            </SelectTrigger>
            <SelectContent>
              {books.map((book) => (
                <SelectItem key={book.name} value={book.name}>
                  {book.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={currentChapter.toString()} onValueChange={(value) => setCurrentChapter(parseInt(value))}>
            <SelectTrigger className="w-20" data-testid="select-chapter">
              <SelectValue placeholder="Ch" />
            </SelectTrigger>
            <SelectContent>
              {chapters.map((chapter) => (
                <SelectItem key={chapter} value={chapter.toString()}>
                  {chapter}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        variant="ghost" 
        size="sm" 
        onClick={onNotesClick}
        data-testid="button-notes"
        className="flex items-center gap-2"
      >
        <NotebookPen className="h-4 w-4" />
        Notes
      </Button>
    </header>
  );
}