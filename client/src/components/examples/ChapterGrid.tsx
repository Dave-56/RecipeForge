import ChapterGrid from '../ChapterGrid';

export default function ChapterGridExample() {
  return (
    <div className="p-6 max-w-4xl">
      <ChapterGrid 
        bookName="John"
        totalChapters={21}
        onChapterSelect={(chapter) => console.log('Selected chapter:', chapter)}
      />
    </div>
  );
}