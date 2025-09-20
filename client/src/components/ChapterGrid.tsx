import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ChapterGridProps {
  bookName: string;
  totalChapters: number;
  onChapterSelect: (chapter: number) => void;
}

export default function ChapterGrid({ bookName, totalChapters, onChapterSelect }: ChapterGridProps) {
  const chapters = Array.from({ length: totalChapters }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
      {chapters.map((chapter) => (
        <Card
          key={chapter}
          className="cursor-pointer hover-elevate transition-all duration-200"
          onClick={() => onChapterSelect(chapter)}
          data-testid={`chapter-${chapter}`}
        >
          <CardContent className="p-4 text-center">
            <span className="text-lg font-semibold text-foreground">
              {chapter}
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}