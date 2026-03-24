"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTask } from "@/lib/api";

interface CreateTaskFormProps {
  projectId: number;
}

export function CreateTaskForm({ projectId }: CreateTaskFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createTask(projectId, {
        title,
        description: description || undefined,
        due_date: dueDate || undefined,
      });
      setTitle("");
      setDescription("");
      setDueDate("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 text-red-600 text-xs font-medium border border-red-100 rounded-lg">
          {error}
        </div>
      )}
      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 ml-1">Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Design homepage"
            required
            className="w-full px-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 ml-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="More details about this task..."
            rows={3}
            className="w-full px-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-black resize-none"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 ml-1">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full px-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm transition-all focus:outline-none focus:border-black text-gray-600"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-black hover:bg-gray-800 disabled:bg-gray-200 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all active:scale-[0.98] mt-2"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto" />
          ) : (
            "Create Task"
          )}
        </button>
      </div>
    </form>
  );
}
