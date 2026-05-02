import React, { useState, useEffect } from 'react';
import axios from 'axios';
import NoteCard from '../NoteCard';

const Dashboard = ({ token, logout }) => {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: '', content: '' });

 const fetchNotes = async () => {
    try {
      // Pull token directly from storage
      const storedToken = localStorage.getItem('token'); 
      const res = await axios.get('http://localhost:5000/api/notes', {
        headers: { 'x-auth-token': storedToken } 
      });
      setNotes(res.data);
    } catch (err) {
      console.error("Error fetching notes", err);
    }
  };

const addNote = async () => {
  // 1. Get the token directly from the browser's storage
  const tokenForServer = localStorage.getItem('token');

  try {
    // 2. Send the POST request with the CORRECT header name
    await axios.post('http://localhost:5000/api/notes', newNote, {
      headers: { 
        'x-auth-token': tokenForServer // This MUST match the backend middleware
      }
    });

    // 3. Clear the inputs and refresh the list
    setNewNote({ title: '', content: '' });
    fetchNotes();
  } catch (err) {
    console.error("Error adding note", err);
  }
};
  return (
    <div style={{ padding: '20px' }}>
      <button onClick={logout}>Logout</button>
      <h1>Dashboard</h1>
      <div>
        <input placeholder="Title" value={newNote.title} onChange={e => setNewNote({...newNote, title: e.target.value})} />
        <input placeholder="Content" value={newNote.content} onChange={e => setNewNote({...newNote, content: e.target.value})} />
        <button onClick={addNote}>Add Note</button>
      </div>
      <div style={{ marginTop: '20px' }}>
        {notes.map(note => <NoteCard key={note.id} note={note} />)}
      </div>
    </div>
  );
};

export default Dashboard;