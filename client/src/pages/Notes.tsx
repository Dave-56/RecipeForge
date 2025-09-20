import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import NotesList from "@/components/NotesList";
import NoteViewer from "@/components/NoteViewer";
import { Note } from "@shared/schema";
import { Link } from "wouter";

export default function Notes() {
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="flex items-center gap-4 p-4 border-b">
        <Link href="/">
          <Button variant="ghost" size="sm" data-testid="button-back-home">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Study
          </Button>
        </Link>
        <h1 className="text-lg font-semibold">Notes</h1>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Notes List */}
        <div className="w-1/3 border-r p-4 overflow-y-auto">
          <NotesList
            selectedNoteId={selectedNote?.id}
            onNoteSelect={setSelectedNote}
          />
        </div>
        
        {/* Note Viewer */}
        <div className="flex-1 p-4">
          <NoteViewer note={selectedNote} />
        </div>
      </div>
    </div>
  );
}