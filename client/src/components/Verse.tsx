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
    <div className="relative group">
      <button
        className={cn(
          "w-full text-left px-12 py-4 transition-all duration-200 hover-elevate",
          "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2",
          "relative block",
          isSelected && "bg-primary/8 border-l-4 border-primary/40",
          isPreview && !isSelected && "bg-primary/4 border-l-4 border-primary/20"
        )}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleMouseEnter}
        onMouseUp={handleMouseUp}
        onClick={handleClick}
        aria-pressed={isSelected}
        data-testid={`verse-${verse.n}`}
      >
        <span className={cn(
          "absolute left-4 top-4 text-xs font-medium select-none transition-colors",
          "text-muted-foreground/60 group-hover:text-muted-foreground/80",
          isSelected && "text-primary/70"
        )}>
          {verse.n}
        </span>
        <div className="text-base leading-7 text-foreground/90 font-normal">
          {verse.text}
        </div>
      </button>
    </div>
  );
}