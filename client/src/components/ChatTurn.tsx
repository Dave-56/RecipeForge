import { ChatTurn as ChatTurnType } from "@shared/schema";
import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

interface ChatTurnProps {
  turn: ChatTurnType;
  isStreaming?: boolean;
}

export default function ChatTurn({ turn, isStreaming }: ChatTurnProps) {
  if (turn.role === 'system') {
    return null; // Don't render system messages
  }

  const isUser = turn.role === 'user';
  const isAssistant = turn.role === 'assistant';

  return (
    <div className={cn("flex gap-3 p-4", isUser && "flex-row-reverse")}>
      <div className={cn(
        "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md",
        isUser ? "bg-primary text-primary-foreground" : "bg-muted"
      )}>
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      
      <div className={cn(
        "flex flex-col space-y-2 max-w-sm",
        isUser && "items-end"
      )}>
        <div className={cn(
          "rounded-lg px-3 py-2 text-sm",
          isUser 
            ? "bg-primary text-primary-foreground" 
            : "bg-muted"
        )}>
          {turn.content}
          {isStreaming && isAssistant && (
            <span className="inline-block w-2 h-4 bg-current ml-1 animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
}