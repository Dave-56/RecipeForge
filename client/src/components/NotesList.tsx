import { Note } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface NotesListProps {
  selectedNoteId?: string;
  onNoteSelect: (note: Note) => void;
}

export default function NotesList({ selectedNoteId, onNoteSelect }: NotesListProps) {
  const { notes, removeNote } = useAppStore();

  const handleDeleteNote = (noteId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    removeNote(noteId);
  };

  if (notes.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center text-muted-foreground">
          <p>No notes yet.</p>
          <p className="text-sm mt-1">
            Create notes by converting study sessions.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      {notes
        .sort((a, b) => b.createdAt - a.createdAt)
        .map((note) => (
          <Card
            key={note.id}
            className={cn(
              "cursor-pointer hover-elevate transition-colors",
              selectedNoteId === note.id && "ring-2 ring-primary"
            )}
            onClick={() => onNoteSelect(note)}
            data-testid={`note-${note.id}`}
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-sm font-medium truncate">
                    {note.title}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    {note.ref} • {new Date(note.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={(e) => handleDeleteNote(note.id, e)}
                  className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  data-testid={`button-delete-note-${note.id}`}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground line-clamp-2">
                {note.body.split('\n')[0]}
              </p>
            </CardContent>
          </Card>
        ))}
    </div>
  );
}