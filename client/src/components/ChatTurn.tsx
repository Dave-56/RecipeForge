import { ChatTurn as ChatTurnType } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ChatTurnProps {
  turn: ChatTurnType;
  isStreaming?: boolean;
  verseRef?: string;
}

export default function ChatTurn({ turn, isStreaming, verseRef }: ChatTurnProps) {
  if (turn.role === 'system') {
    return null; // Don't render system messages
  }

  const isUser = turn.role === 'user';

  return (
    <div className="p-4 border-b border-border/40 last:border-b-0">
      <div className={cn(
        "flex items-start gap-3",
        isUser ? "flex-row-reverse justify-start" : ""
      )}>
        {/* Simple initial instead of icon */}
        <div className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-medium",
          isUser ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
        )}>
          {isUser ? "Y" : "S"}
        </div>
        
        <div className={cn(
          "flex-1 min-w-0",
          isUser ? "text-right" : ""
        )}>
          <div className={cn(
            "flex items-center gap-2 mb-1",
            isUser ? "justify-end flex-row-reverse" : ""
          )}>
            <span className="text-sm font-medium text-foreground">
              {isUser ? "You" : "Study"}
            </span>
            {verseRef && !isUser && (
              <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                @{verseRef}
              </span>
            )}
          </div>
          
          <div className={cn(
            "text-base text-foreground leading-relaxed",
            isUser ? "text-right" : ""
          )}>
            {turn.content}
            {isStreaming && !isUser && (
              <span className="inline-block w-1 h-4 bg-muted-foreground ml-1 animate-pulse" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}