import { cn } from "@/lib/utils";
import { Verse as VerseType } from "@shared/schema";

interface VerseProps {
  verse: VerseType;
  isSelected: boolean;
  isPreview?: boolean;
  onMouseDown: (verseNumber: number) => void;
  onMouseEnter: (verseNumber: number) => void;
  onMouseUp: (verseNumber: number) => void;
  onClick: (verseNumber: number) => void;
}

export default function Verse({ verse, isSelected, isPreview = false, onMouseDown, onMouseEnter, onMouseUp, onClick }: VerseProps) {
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    onMouseDown(verse.n);
  };

  const handleMouseEnter = () => {
    onMouseEnter(verse.n);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    e.preventDefault();
    onMouseUp(verse.n);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick(verse.n);
  };

  return (
    <button
      className={cn(
        "group inline-block text-left p-2 rounded-md transition-colors hover-elevate",
        "focus:outline-none focus:ring-2 focus:ring-primary/20",
        isSelected && "bg-primary/10 border border-primary/20",
        isPreview && !isSelected && "bg-primary/5 border border-primary/10"
      )}
      onMouseDown={handleMouseDown}
      onMouseEnter={handleMouseEnter}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
      aria-pressed={isSelected}
      data-testid={`verse-${verse.n}`}
    >
      <span className="text-xs text-muted-foreground font-medium mr-2 select-none">
        {verse.n}
      </span>
      <span className="font-serif text-base leading-relaxed">
        {verse.text}
      </span>
    </button>
  );
}