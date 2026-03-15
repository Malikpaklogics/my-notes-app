import React from 'react';

function NoteCard({ note, onDelete }) {
  return (
    <div className="bg-white shadow rounded-lg p-5 flex justify-between items-start">
      <div>
        <h3 className="text-lg font-bold text-gray-800">{note.title}</h3>
        <p className="text-gray-600 mt-1">{note.content}</p>
      </div>
      <button
        onClick={() => onDelete(note.id)}
        className="ml-4 text-red-400 hover:text-red-600 font-bold text-xl transition"
        title="Delete Note"
      >
        &times;
      </button>
    </div>
  );
}

export default NoteCard;