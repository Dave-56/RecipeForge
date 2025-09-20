import { cn } from "@/lib/utils";
import { Verse as VerseType } from "@shared/schema";

interface VerseProps {
  verse: VerseType;
  isSelected: boolean;
  onSelect: (verseNumber: number, isShiftClick: boolean) => void;
}

export default function Verse({ verse, isSelected, onSelect }: VerseProps) {
  const handleClick = (e: React.MouseEvent) => {
    onSelect(verse.n, e.shiftKey);
  };

  return (
    <button
      className={cn(
        "group inline-block text-left p-2 rounded-md transition-colors hover-elevate",
        "focus:outline-none focus:ring-2 focus:ring-primary/20",
        isSelected && "bg-primary/10 border border-primary/20"
      )}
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