import { Book } from "@shared/schema";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookGridProps {
  books: Book[];
  onBookSelect: (bookName: string) => void;
}

export default function BookGrid({ books, onBookSelect }: BookGridProps) {
  return (
    <div className="grid grid-cols-2 gap-1 max-h-96 overflow-y-auto">
      {books.map((book) => (
        <button
          key={book.name}
          className="flex items-center justify-between p-3 text-left hover-elevate rounded-md transition-all duration-200 group"
          onClick={() => onBookSelect(book.name)}
          data-testid={`book-${book.name.toLowerCase()}`}
        >
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-foreground truncate">{book.name}</h3>
            <p className="text-xs text-muted-foreground">
              {book.chapters} {book.chapters === 1 ? 'chapter' : 'chapters'}
            </p>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        </button>
      ))}
    </div>
  );
}