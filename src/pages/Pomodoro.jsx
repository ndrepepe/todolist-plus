import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Bell } from 'lucide-react';
import { clsx } from 'clsx';

const Pomodoro = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('work'); // work, shortBreak, longBreak
    const timerRef = useRef(null);

    const modes = {
        work: { label: 'Focus Time', minutes: 25, color: 'text-primary', bg: 'bg-primary' },
        shortBreak: { label: 'Short Break', minutes: 5, color: 'text-teal-500', bg: 'bg-teal-500' },
        longBreak: { label: 'Long Break', minutes: 15, color: 'text-blue-500', bg: 'bg-blue-500' },
    };

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            clearInterval(timerRef.current);
            // Play notification sound here if desired
            new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg').play().catch(() => { });
        }

        return () => clearInterval(timerRef.current);
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(modes[mode].minutes * 60);
    };

    const changeMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(modes[newMode].minutes * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = ((modes[mode].minutes * 60 - timeLeft) / (modes[mode].minutes * 60)) * 100;

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Pomodoro Timer</h2>
                <p className="text-slate-500 dark:text-slate-400">Stay focused and productive</p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
                {/* Progress Bar Background */}
                <div
                    className={clsx("absolute bottom-0 left-0 h-2 transition-all duration-1000 ease-linear", modes[mode].bg)}
                    style={{ width: `${progress}%` }}
                />

                <div className="flex justify-center gap-4 mb-12">
                    {Object.entries(modes).map(([key, value]) => (
                        <button
                            key={key}
                            onClick={() => changeMode(key)}
                            className={clsx(
                                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                                mode === key
                                    ? `${value.bg} text-white shadow-lg transform scale-105`
                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                            )}
                        >
                            {value.label}
                        </button>
                    ))}
                </div>

                <div className="text-center mb-12">
                    <div className={clsx("text-8xl md:text-9xl font-bold font-mono tracking-wider transition-colors duration-300", modes[mode].color)}>
                        {formatTime(timeLeft)}
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 mt-4 font-medium flex items-center justify-center gap-2">
                        {mode === 'work' ? <Brain size={20} /> : <Coffee size={20} />}
                        {isActive ? 'Time to focus!' : 'Ready to start?'}
                    </p>
                </div>

                <div className="flex justify-center gap-6">
                    <button
                        onClick={toggleTimer}
                        className={clsx(
                            "w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all transform hover:scale-110 active:scale-95",
                            isActive ? 'bg-slate-700 hover:bg-slate-600' : modes[mode].bg
                        )}
                    >
                        {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                    </button>

                    <button
                        onClick={resetTimer}
                        className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-all transform hover:scale-110 active:scale-95"
                    >
                        <RotateCcw size={28} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm">
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">25:00</h4>
                    <p className="text-sm text-slate-500">Focus Duration</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm">
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">05:00</h4>
                    <p className="text-sm text-slate-500">Short Break</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm">
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">15:00</h4>
                    <p className="text-sm text-slate-500">Long Break</p>
                </div>
            </div>
        </div>
    );
};

export default Pomodoro;
