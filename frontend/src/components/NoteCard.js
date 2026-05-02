import React from 'react';

const NoteCard = ({ note }) => (
  <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
    <h4>{note.title}</h4>
    <p>{note.content}</p>
  </div>
);

export default NoteCard;