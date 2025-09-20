import { Card, CardContent } from "@/components/ui/card";
import { Book } from "@shared/schema";
import { BookOpen } from "lucide-react";

interface BookGridProps {
  books: Book[];
  onBookSelect: (bookName: string) => void;
}

export default function BookGrid({ books, onBookSelect }: BookGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {books.map((book) => (
        <Card
          key={book.name}
          className="cursor-pointer hover-elevate transition-all duration-200"
          onClick={() => onBookSelect(book.name)}
          data-testid={`book-${book.name.toLowerCase()}`}
        >
          <CardContent className="p-6 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{book.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {book.chapters} {book.chapters === 1 ? 'chapter' : 'chapters'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}