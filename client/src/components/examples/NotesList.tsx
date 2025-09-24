import NotesList from '../NotesList';

export default function NotesListExample() {
  return (
    <div className="w-80 p-4">
      <NotesList
        selectedNoteId={undefined}
        onNoteSelect={(note) => console.log('Selected note:', note?.title)}
      />
    </div>
  );
}