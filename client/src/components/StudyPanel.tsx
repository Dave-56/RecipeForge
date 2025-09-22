import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, NotebookPen, Trash2, Send } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { formatRef, createThreadId } from "@/lib/ref";
import { aiAnswer, aiSummarize } from "@/lib/aiAPI";
import { ChatTurn, ChatThread } from "@shared/schema";
import ChatTurnComponent from "./ChatTurn";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notesApi } from "@/lib/api";

interface StudyPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StudyPanel({ isOpen, onClose }: StudyPanelProps) {
  const { selection, threads, updateThread } = useAppStore();
  const [newQuestion, setNewQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createNoteMutation = useMutation({
    mutationFn: notesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  // Find current thread for this selection
  const currentThread = selection ? Object.values(threads).find(thread => 
    thread.selectedVerses.book === selection.book &&
    thread.selectedVerses.chapter === selection.chapter &&
    thread.selectedVerses.start === selection.start &&
    thread.selectedVerses.end === selection.end
  ) : null;

  const handleSendQuestion = async () => {
    if (!newQuestion.trim() || !currentThread || !selection) return;

    setIsLoading(true);
    
    // Add user turn
    const userTurn: ChatTurn = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: newQuestion.trim(),
      createdAt: Date.now(),
    };

    const updatedThread: ChatThread = {
      ...currentThread,
      turns: [...currentThread.turns, userTurn],
    };
    
    updateThread(currentThread.id, updatedThread);
    setNewQuestion("");

    // Generate AI response
    try {
      const assistantResponse = await aiAnswer(newQuestion, formatRef(selection));
      const assistantTurn: ChatTurn = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: assistantResponse,
        createdAt: Date.now(),
      };

      const finalThread: ChatThread = {
        ...updatedThread,
        turns: [...updatedThread.turns, assistantTurn],
      };
      
      updateThread(currentThread.id, finalThread);
    } catch (error) {
      console.error('Error getting AI response:', error);
      // Fallback response on error
      const assistantTurn: ChatTurn = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: 'I apologize, but I\'m having trouble generating a response right now. Please try again.',
        createdAt: Date.now(),
      };

      const finalThread: ChatThread = {
        ...updatedThread,
        turns: [...updatedThread.turns, assistantTurn],
      };
      
      updateThread(currentThread.id, finalThread);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConvertToNote = async () => {
    if (!currentThread) return;

    try {
      const summary = await aiSummarize(currentThread);
      const noteData = {
        title: summary.title,
        ref: currentThread.ref,
        body: summary.body,
      };

      await createNoteMutation.mutateAsync(noteData);
      toast({
        title: "Saved as note",
        description: `Created note: ${summary.title}`,
      });
    } catch (error) {
      console.error('Error creating note:', error);
      toast({
        title: "Error",
        description: "Failed to save note",
        variant: "destructive",
      });
    }
  };

  const handleClearChat = () => {
    if (!currentThread || !selection) return;
    
    // Create new thread with just the initial explanation
    const threadId = createThreadId(selection);
    const systemTurn = currentThread.turns.find(t => t.role === 'system');
    const initialAssistantTurn = currentThread.turns.find(t => t.role === 'assistant');
    
    if (systemTurn && initialAssistantTurn) {
      const newThread: ChatThread = {
        ...currentThread,
        id: threadId,
        turns: [systemTurn, initialAssistantTurn],
      };
      updateThread(currentThread.id, newThread);
    }
  };

  if (!isOpen || !selection || !currentThread) {
    return null;
  }

  const visibleTurns = currentThread.turns.filter(turn => turn.role !== 'system');

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="text-lg">Study</CardTitle>
          <p className="text-sm text-muted-foreground">{currentThread.ref}</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleConvertToNote}
            data-testid="button-convert-note"
          >
            <NotebookPen className="h-4 w-4 mr-2" />
            Convert to Note
          </Button>
          
          <Button
            size="sm"
            variant="ghost"
            onClick={handleClearChat}
            data-testid="button-clear-chat"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          
          <Button
            size="sm"
            variant="ghost"
            onClick={onClose}
            data-testid="button-close-study"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        <div className="flex-1 overflow-y-auto">
          {visibleTurns.map((turn) => (
            <ChatTurnComponent 
              key={turn.id} 
              turn={turn} 
              verseRef={`${selection.chapter}:${selection.start}${selection.start !== selection.end ? `-${selection.end}` : ''}`}
            />
          ))}
          {isLoading && (
            <div className="p-4 border-b border-border/40">
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-medium bg-muted text-muted-foreground">
                  S
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-foreground">Study</span>
                    <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                      @{selection.chapter}:{selection.start}{selection.start !== selection.end ? `-${selection.end}` : ''}
                    </span>
                  </div>
                  <div className="text-sm text-foreground leading-relaxed">
                    <div className="h-4 bg-muted-foreground/30 rounded animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Ask a follow-up question..."
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendQuestion()}
              disabled={isLoading}
              data-testid="input-question"
            />
            <Button
              size="sm"
              onClick={handleSendQuestion}
              disabled={!newQuestion.trim() || isLoading}
              data-testid="button-send-question"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}