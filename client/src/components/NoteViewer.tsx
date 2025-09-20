import { Note } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface NoteViewerProps {
  note: Note | null;
}

export default function NoteViewer({ note }: NoteViewerProps) {
  if (!note) {
    return (
      <Card className="h-full">
        <CardContent className="p-6 flex items-center justify-center h-full text-center text-muted-foreground">
          <div>
            <p>Select a note to view its content.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">{note.title}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {note.ref} • {new Date(note.createdAt).toLocaleDateString()}
        </p>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none">
          {note.body.split('\n').map((line, index) => (
            <p key={index} className={line.startsWith('•') ? 'text-sm ml-4' : 'mb-3'}>
              {line}
            </p>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}