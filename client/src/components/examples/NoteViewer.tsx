import NoteViewer from '../NoteViewer';

export default function NoteViewerExample() {
  const sampleNote = {
    id: 'note-1',
    title: 'Summary — John 3:16',
    ref: 'John 3:16',
    body: 'This verse reveals God\'s universal love and the path to salvation through Christ.\n\n• God\'s love is universal and sacrificial\n• Faith in Christ leads to eternal life\n• Salvation is available to all who believe\n• Christ\'s sacrifice demonstrates divine love',
    createdAt: new Date(),
  };

  return (
    <div className="w-96 h-80">
      <NoteViewer note={sampleNote} />
    </div>
  );
}