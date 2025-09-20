import NotesList from '../NotesList';
import { useAppStore } from '@/lib/store';
import { useEffect } from 'react';

export default function NotesListExample() {
  const { addNote } = useAppStore();

  useEffect(() => {
    // Add some sample notes for demo
    const sampleNotes = [
      {
        id: 'note-1',
        title: 'Summary — John 3:16',
        ref: 'John 3:16',
        body: 'This verse reveals God\'s universal love and the path to salvation.\n\n• God\'s love is universal and sacrificial\n• Faith in Christ leads to eternal life\n• Salvation is available to all who believe',
        createdAt: Date.now() - 86400000, // 1 day ago
      },
      {
        id: 'note-2',
        title: 'Summary — John 3:1-8',
        ref: 'John 3:1-8',
        body: 'The conversation between Jesus and Nicodemus about spiritual rebirth.\n\n• Spiritual rebirth is necessary for God\'s kingdom\n• Physical and spiritual birth are different\n• The Holy Spirit enables this transformation',
        createdAt: Date.now() - 172800000, // 2 days ago
      },
    ];

    sampleNotes.forEach(note => addNote(note));
  }, [addNote]);

  return (
    <div className="w-80 p-4">
      <NotesList
        selectedNoteId="note-1"
        onNoteSelect={(note) => console.log('Selected note:', note.title)}
      />
    </div>
  );
}