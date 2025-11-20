import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Calendar, Image as ImageIcon, X, CheckCircle2, Circle } from 'lucide-react';
import { clsx } from 'clsx';

const Todo = () => {
    const { user } = useAuth();
    const [todos, setTodos] = useLocalStorage(`todos_${user.username}`, []);
    const [newTask, setNewTask] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [selectedImage, setSelectedImage] = useState(null);
    const [filter, setFilter] = useState('all'); // all, active, completed

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const addTodo = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        const newTodo = {
            id: Date.now(),
            text: newTask,
            completed: false,
            priority,
            dueDate,
            image: selectedImage,
            createdAt: new Date().toISOString(),
        };

        setTodos([newTodo, ...todos]);
        setNewTask('');
        setPriority('medium');
        setDueDate('');
        setSelectedImage(null);
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    const priorityColors = {
        low: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
        medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
        high: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Tasks</h2>
                    <p className="text-slate-500 dark:text-slate-400">Manage your daily goals</p>
                </div>

                <div className="flex bg-white dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
                    {['all', 'active', 'completed'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={clsx(
                                'px-4 py-2 rounded-md text-sm font-medium capitalize transition-all',
                                filter === f
                                    ? 'bg-primary text-white shadow-sm'
                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Add Task Form */}
            <form onSubmit={addTodo} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex flex-col gap-4">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="What needs to be done?"
                            className="flex-1 bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none"
                        />
                        <button
                            type="submit"
                            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2"
                        >
                            <Plus size={20} />
                            <span className="hidden md:inline">Add Task</span>
                        </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="bg-slate-50 dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none"
                        >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                        </select>

                        <div className="relative">
                            <input
                                type="date"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className="bg-slate-50 dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none"
                            />
                        </div>

                        <label className="cursor-pointer flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-900 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            <ImageIcon size={18} />
                            <span>{selectedImage ? 'Image Added' : 'Add Image'}</span>
                            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>

                        {selectedImage && (
                            <button
                                type="button"
                                onClick={() => setSelectedImage(null)}
                                className="text-red-500 hover:text-red-600"
                            >
                                <X size={18} />
                            </button>
                        )}
                    </div>
                </div>
            </form>

            {/* Task List */}
            <div className="space-y-3">
                {filteredTodos.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                        <p>No tasks found. Start by adding one!</p>
                    </div>
                ) : (
                    filteredTodos.map((todo) => (
                        <div
                            key={todo.id}
                            className={clsx(
                                'group flex flex-col md:flex-row gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-md',
                                todo.completed && 'opacity-75'
                            )}
                        >
                            <div className="flex items-start gap-4 flex-1">
                                <button
                                    onClick={() => toggleTodo(todo.id)}
                                    className={clsx(
                                        'mt-1 transition-colors',
                                        todo.completed ? 'text-primary' : 'text-slate-300 dark:text-slate-600 hover:text-primary'
                                    )}
                                >
                                    {todo.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                </button>

                                <div className="flex-1 space-y-2">
                                    <div className="flex items-start justify-between gap-2">
                                        <p className={clsx(
                                            'text-lg font-medium transition-all',
                                            todo.completed ? 'text-slate-500 line-through' : 'text-slate-900 dark:text-white'
                                        )}>
                                            {todo.text}
                                        </p>
                                        <button
                                            onClick={() => deleteTodo(todo.id)}
                                            className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className={clsx('text-xs px-2 py-1 rounded-full font-medium', priorityColors[todo.priority])}>
                                            {todo.priority}
                                        </span>
                                        {todo.dueDate && (
                                            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                                                <Calendar size={14} />
                                                {new Date(todo.dueDate).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>

                                    {todo.image && (
                                        <div className="mt-3">
                                            <img src={todo.image} alt="Task attachment" className="max-h-48 rounded-lg object-cover border border-slate-200 dark:border-slate-700" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Todo;
