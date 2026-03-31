import { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
  } from "firebase/firestore";

import "./App.css";
function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const notesCollection = collection(db, "notes");
// CREATE
const addNote = async () => {
  if (note.trim() === "") return;
  await addDoc(notesCollection, {
  text: note,
  createdAt: new Date()
});

setNote("");
fetchNotes();
};
// READ
const fetchNotes = async () => {
const data = await getDocs(notesCollection);
setNotes(
data.docs.map((doc) => ({
...doc.data(),
id: doc.id
}))
);
};
// DELETE
const deleteNote = async (id) => {
const noteDoc = doc(db, "notes", id);
await deleteDoc(noteDoc);
fetchNotes();
};
useEffect(() => {
fetchNotes();
}, []);
return (
<div className="app">
<header className="app-header">
<div className="header-content">
<h1>My Notes</h1>
<p className="tagline">Keep your thoughts organized</p>
</div>
</header>

<main className="app-main">
<div className="input-wrapper">
<div className="input-group">
<input
type="text"
placeholder="Add a new note..."
value={note}
onChange={(e) => setNote(e.target.value)}
className="note-input"
/>
<button onClick={addNote} className="btn-primary">Add Note</button>
</div>
</div>

<section className="notes-section">
{notes.length === 0 ? (
<div className="empty-state">
<p>No notes yet. Create one to get started!</p>
</div>
) : (
<div className="notes-grid">
{notes.map((n) => (
<div className="note-card" key={n.id}>
<div className="note-content">
<p className="note-text">{n.text}</p>
<span className="note-date">
{new Date(n.createdAt?.toDate?.() || n.createdAt).toLocaleDateString()}
</span>
</div>
<button onClick={() => deleteNote(n.id)} className="btn-delete">Delete</button>
</div>
))}
</div>
)}
</section>
</main>
</div>
);
}
export default App;