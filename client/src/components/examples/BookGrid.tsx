import BookGrid from '../BookGrid';
import { books } from '@/lib/fixtures';

export default function BookGridExample() {
  return (
    <div className="p-6 max-w-4xl">
      <BookGrid 
        books={books} 
        onBookSelect={(bookName) => console.log('Selected book:', bookName)}
      />
    </div>
  );
}