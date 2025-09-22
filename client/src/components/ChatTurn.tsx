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
    <div className={cn(
      "p-4 border-b border-border/40 last:border-b-0",
      isUser ? "bg-muted/30" : ""
    )}>
      <div className={cn(
        "flex items-start gap-3",
        isUser ? "justify-end" : ""
      )}>
        {/* Icon only for non-user (Study) messages */}
        {!isUser && (
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-medium bg-muted text-muted-foreground">
            S
          </div>
        )}
        
        <div className={cn(
          "flex-1 min-w-0"
        )}>
          <div className={cn(
            "flex items-center gap-2 mb-1",
            isUser ? "justify-end" : ""
          )}>
            {isUser ? (
              <>
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-medium bg-primary/10 text-primary">
                  Y
                </div>
                <span className="text-sm font-medium text-foreground">
                  You
                </span>
              </>
            ) : (
              <>
                <span className="text-sm font-medium text-foreground">
                  Study
                </span>
                {verseRef && (
                  <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                    @{verseRef}
                  </span>
                )}
              </>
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