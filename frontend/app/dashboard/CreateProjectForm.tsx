"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProject } from "@/lib/api";

export function CreateProjectForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createProject(name);
      setName("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create project");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New project name..."
          required
          className="w-full px-4 py-2 bg-white/50 border border-slate-200 rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white"
        />
        {error && (
          <span className="absolute -bottom-6 left-0 text-[10px] text-red-500 font-medium whitespace-nowrap animate-in fade-in slide-in-from-top-1">
            {error}
          </span>
        )}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-2 bg-black hover:bg-gray-800 disabled:bg-gray-200 text-white text-sm font-bold rounded-xl transition-all active:scale-95 whitespace-nowrap"
      >
        {loading ? (
          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto" />
        ) : (
          "Create Project"
        )}
      </button>
    </form>
  );
}
