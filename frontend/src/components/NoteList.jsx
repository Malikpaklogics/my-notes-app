import React from 'react';
import NoteCard from './NoteCard';

function NoteList({ notes, onDelete }) {
  if (notes.length === 0) {
    return <p className="text-center text-gray-400 mt-10">No notes yet. Add one above! 👆</p>;
  }

  return (
    <div className="grid gap-4">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default NoteList;