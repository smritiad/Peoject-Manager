"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateTask, deleteTask, Task } from "@/lib/api";

interface TaskListProps {
  tasks: Task[];
  projectId: number;
}

interface TaskItemProps {
  task: Task;
  projectId: number;
  onUpdate: () => void;
}

function TaskItem({ task, projectId, onUpdate }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [status, setStatus] = useState(task.status);
  const [dueDate, setDueDate] = useState(task.due_date || "");
  const [loading, setLoading] = useState(false);

  async function handleStatusChange(newStatus: "todo" | "in_progress" | "done") {
    setLoading(true);
    try {
      await updateTask(projectId, task.id, { status: newStatus });
      setStatus(newStatus);
      onUpdate();
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setLoading(true);
    try {
      await updateTask(projectId, task.id, {
        title,
        description: description || undefined,
        status,
        due_date: dueDate || undefined,
      });
      setIsEditing(false);
      onUpdate();
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this task?")) return;
    setLoading(true);
    try {
      await deleteTask(projectId, task.id);
      onUpdate();
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  const statusStyles = {
    todo: "bg-gray-100 text-gray-600",
    in_progress: "bg-gray-800 text-white",
    done: "bg-gray-200 text-gray-500 line-through",
  };

  if (isEditing) {
    return (
      <div className="glass p-6 rounded-2xl animate-in fade-in zoom-in duration-200">
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-all"
            placeholder="Task title"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Description"
            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-all resize-none"
          />
          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "todo" | "in_progress" | "done")}
              className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-all"
            >
              <option value="todo">Todo</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </select>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-all"
            />
            <div className="ml-auto flex gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="px-6 py-2 bg-black hover:bg-gray-800 disabled:bg-gray-200 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all active:scale-95"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass group p-6 rounded-2xl transition-all hover:border-black relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${statusStyles[status]}`}>
              {status.replace('_', ' ')}
            </span>
            {task.due_date && (
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">
                Due: {task.due_date}
              </span>
            )}
          </div>
          <h3 className={`text-lg font-bold text-black ${status === 'done' ? 'opacity-30 line-through' : ''}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-400 mt-1 line-clamp-1 italic">{task.description}</p>
          )}
        </div>

        <div className="flex items-center gap-2 sm:self-center">
          <div className="flex bg-white/50 p-1 rounded-xl border border-gray-100 shadow-sm">
            <button
              onClick={() => handleStatusChange("todo")}
              title="Todo"
              className={`p-1.5 rounded-lg transition-all ${status === 'todo' ? 'bg-black text-white' : 'text-gray-300 hover:text-black'}`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            <button
              onClick={() => handleStatusChange("in_progress")}
              title="In Progress"
              className={`p-1.5 rounded-lg transition-all ${status === 'in_progress' ? 'bg-black text-white' : 'text-gray-300 hover:text-black'}`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
            <button
              onClick={() => handleStatusChange("done")}
              title="Done"
              className={`p-1.5 rounded-lg transition-all ${status === 'done' ? 'bg-black text-white' : 'text-gray-300 hover:text-black'}`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
          </div>
          
          <div className="w-px h-6 bg-gray-100 mx-1 hidden sm:block"></div>

          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-gray-300 hover:text-black transition-all active:scale-90"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="p-2 text-gray-300 hover:text-red-500 transition-all active:scale-90"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export function TaskList({ tasks, projectId }: TaskListProps) {
  const router = useRouter();

  function handleUpdate() {
    router.refresh();
  }

  if (tasks.length === 0) {
    return (
      <div className="glass p-12 rounded-3xl text-center border-dashed border-2 border-gray-100">
        <p className="text-gray-400 font-medium italic text-sm tracking-tight">
          Your task list is currently empty.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          projectId={projectId}
          onUpdate={handleUpdate}
        />
      ))}
    </div>
  );
}
