import React from 'react';
import { Link } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, StickyNote, Clock, ArrowRight, Calendar } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [todos] = useLocalStorage(`todos_${user.username}`, []);
    const [notes] = useLocalStorage(`notes_${user.username}`, []);

    const pendingTasks = todos.filter(t => !t.completed).length;
    const completedTasks = todos.filter(t => t.completed).length;
    const totalNotes = notes.length;

    const recentTasks = todos.slice(0, 3);
    const recentNotes = notes.slice(0, 3);

    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                        {greeting()}, {user.name.split(' ')[0]}!
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400">Here's what's happening today.</p>
                </div>
                <div className="text-right hidden md:block">
                    <p className="text-lg font-medium text-slate-900 dark:text-white">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-primary to-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-primary/20">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <CheckCircle2 size={24} />
                        </div>
                        <span className="text-sm font-medium bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                            {todos.length} Total
                        </span>
                    </div>
                    <h3 className="text-4xl font-bold mb-1">{pendingTasks}</h3>
                    <p className="text-indigo-100">Pending Tasks</p>
                </div>

                <div className="bg-gradient-to-br from-secondary to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-secondary/20">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <StickyNote size={24} />
                        </div>
                    </div>
                    <h3 className="text-4xl font-bold mb-1">{totalNotes}</h3>
                    <p className="text-purple-100">Notes Created</p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg">
                            <Clock size={24} />
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Focus Mode</h3>
                    <Link to="/pomodoro" className="text-sm text-primary hover:underline flex items-center gap-1">
                        Start Timer <ArrowRight size={14} />
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Tasks */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Tasks</h3>
                        <Link to="/todo" className="text-sm text-primary font-medium hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {recentTasks.length > 0 ? (
                            recentTasks.map(task => (
                                <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                                    <div className={`w-2 h-2 rounded-full ${task.completed ? 'bg-green-500' : 'bg-orange-500'}`} />
                                    <span className={`flex-1 font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                                        {task.text}
                                    </span>
                                    {task.dueDate && (
                                        <span className="text-xs text-slate-400 flex items-center gap-1">
                                            <Calendar size={12} />
                                            {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                        </span>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 text-center py-4">No tasks yet.</p>
                        )}
                    </div>
                </div>

                {/* Recent Notes */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Notes</h3>
                        <Link to="/notes" className="text-sm text-primary font-medium hover:underline">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {recentNotes.length > 0 ? (
                            recentNotes.map(note => (
                                <div key={note.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">{note.title || 'Untitled Note'}</h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{note.content}</p>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 text-center py-4">No notes yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
