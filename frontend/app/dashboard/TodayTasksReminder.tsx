"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, BellRing } from "lucide-react";

interface Task {
  id: number;
  title: string;
}

export function TodayTasksReminder({ tasksCount }: { tasksCount: number }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if we have tasks for today and haven't shown the reminder in this session yet
    const hasShown = sessionStorage.getItem("today_tasks_reminder_shown");
    if (tasksCount > 0 && !hasShown) {
      setIsVisible(true);
      sessionStorage.setItem("today_tasks_reminder_shown", "true");
    }
  }, [tasksCount]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 glass p-6 rounded-2xl shadow-xl border border-indigo-100 max-w-sm animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2 text-indigo-600 font-bold">
          <BellRing size={20} className="animate-pulse" />
          <h3>Reminder</h3>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={18} />
        </button>
      </div>
      
      <p className="text-gray-700 text-sm mb-4">
        You have <span className="font-bold text-black">{tasksCount} {tasksCount === 1 ? 'task' : 'tasks'}</span> due today. Don't forget to check them!
      </p>
      
      <div className="flex gap-3">
        <Link 
          href="/tasks/today" 
          onClick={() => setIsVisible(false)}
          className="flex-1 bg-black text-white text-center py-2 px-4 rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors"
        >
          View Tasks
        </Link>
        <button 
          onClick={() => setIsVisible(false)}
          className="flex-1 bg-gray-100 text-black text-center py-2 px-4 rounded-xl text-sm font-bold hover:bg-gray-200 transition-colors"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
