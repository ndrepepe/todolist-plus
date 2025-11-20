import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Image as ImageIcon, X, Search, Maximize2 } from 'lucide-react';
import { clsx } from 'clsx';

const Notes = () => {
    const { user } = useAuth();
    const [notes, setNotes] = useLocalStorage(`notes_${user.username}`, []);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Form State
    const [currentNote, setCurrentNote] = useState({ title: '', content: '', image: null });

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setCurrentNote(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const saveNote = (e) => {
        e.preventDefault();
        if (!currentNote.title.trim() && !currentNote.content.trim()) return;

        const newNote = {
            id: Date.now(),
            ...currentNote,
            createdAt: new Date().toISOString(),
        };

        setNotes([newNote, ...notes]);
        closeModal();
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentNote({ title: '', content: '', image: null });
    };

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Notes</h2>
                    <p className="text-slate-500 dark:text-slate-400">Capture your ideas</p>
                </div>

                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search notes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-secondary outline-none"
                        />
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-secondary hover:bg-secondary/90 text-white px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2"
                    >
                        <Plus size={20} />
                        <span className="hidden md:inline">New Note</span>
                    </button>
                </div>
            </div>

            {/* Notes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotes.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-slate-500 dark:text-slate-400">
                        <p>No notes found. Create your first note!</p>
                    </div>
                ) : (
                    filteredNotes.map((note) => (
                        <div
                            key={note.id}
                            className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
                        >
                            {note.image && (
                                <div className="h-48 overflow-hidden">
                                    <img src={note.image} alt={note.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                                </div>
                            )}
                            <div className="p-5 flex-1 flex flex-col">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{note.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm whitespace-pre-wrap flex-1 line-clamp-4">
                                    {note.content}
                                </p>
                                <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                                    <span className="text-xs text-slate-400">
                                        {new Date(note.createdAt).toLocaleDateString()}
                                    </span>
                                    <button
                                        onClick={() => deleteNote(note.id)}
                                        className="text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Create Note Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">New Note</h3>
                            <button onClick={closeModal} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={saveNote} className="p-6 space-y-4">
                            <input
                                type="text"
                                placeholder="Note Title"
                                value={currentNote.title}
                                onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                                className="w-full text-lg font-bold bg-transparent border-none placeholder-slate-400 focus:ring-0 p-0 text-slate-900 dark:text-white"
                                autoFocus
                            />

                            <textarea
                                placeholder="Start typing..."
                                value={currentNote.content}
                                onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                                className="w-full h-64 resize-none bg-transparent border-none placeholder-slate-400 focus:ring-0 p-0 text-slate-600 dark:text-slate-300 leading-relaxed"
                            />

                            {currentNote.image && (
                                <div className="relative rounded-xl overflow-hidden max-h-64 bg-slate-100 dark:bg-slate-900">
                                    <img src={currentNote.image} alt="Preview" className="w-full h-full object-contain" />
                                    <button
                                        type="button"
                                        onClick={() => setCurrentNote({ ...currentNote, image: null })}
                                        className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            )}

                            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                                <label className="cursor-pointer flex items-center gap-2 text-slate-500 hover:text-secondary transition-colors">
                                    <ImageIcon size={20} />
                                    <span className="text-sm font-medium">Add Image</span>
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                </label>

                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-6 py-2 bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-lg shadow-lg shadow-secondary/30 transition-all"
                                    >
                                        Save Note
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Notes;
