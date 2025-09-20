import BookGrid from "@/components/BookGrid";
import { books } from "@/lib/fixtures";
import { useLocation } from "wouter";

export default function BookHome() {
  const [, setLocation] = useLocation();

  const handleBookSelect = (bookName: string) => {
    setLocation(`/book/${bookName}`);
  };


  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome to Scriptus</h1>
            <p className="text-lg text-muted-foreground mb-1">
              Your AI-Powered Scripture Study Platform
            </p>
            <p className="text-sm text-muted-foreground">
              Choose a book of the Bible to begin your study journey
            </p>
          </div>
          
          <BookGrid books={books} onBookSelect={handleBookSelect} />
        </div>
      </div>
    </div>
  );
}