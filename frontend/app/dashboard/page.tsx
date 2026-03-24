import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LogoutButton } from "./LogoutButton";
import { CreateProjectForm } from "./CreateProjectForm";
import { TodayTasksReminder } from "./TodayTasksReminder";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface Project {
  id: number;
  name: string;
  owner_id: number;
}

async function getProjects(token: string): Promise<Project[]> {
  const res = await fetch(`${API_URL}/projects`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
}

async function getTodayTasks(token: string) {
  const res = await fetch(`${API_URL}/dashboard/tasks/today`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
}

import AuthenticatedLayout from "../components/AuthenticatedLayout";
import { HamburgerButton } from "../components/ClientLayout";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  const projects = await getProjects(token);
  const todayTasks = await getTodayTasks(token);
  const pendingTodayTasks = todayTasks.filter((t: any) => t.status !== "done");

  return (
    <AuthenticatedLayout>
      <TodayTasksReminder tasksCount={pendingTodayTasks.length} />
    <div className="min-h-screen">
      <header className="glass sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <HamburgerButton />
            <h1 className="text-lg font-bold text-black tracking-tight">
              Task Manager
            </h1>
          </div>
          <LogoutButton />
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-8 border-b border-gray-100">
          <div>
            <h2 className="text-3xl font-bold text-black mb-1">
              Projects
            </h2>
            <p className="text-gray-500 text-sm italic">Organize your workflow</p>
          </div>
          <div className="glass p-3 rounded-2xl md:w-auto w-full">
            <CreateProjectForm />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.length === 0 ? (
            <div className="col-span-full glass p-16 rounded-3xl text-center border-dashed border-2 border-gray-200">
              <h3 className="text-gray-400 font-medium italic">No projects found.</h3>
            </div>
          ) : (
            projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="glass group p-6 rounded-2xl transition-all hover:border-black hover:shadow-lg"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-gray-100 text-black rounded-xl flex items-center justify-center font-bold text-lg group-hover:bg-black group-hover:text-white transition-colors">
                    {project.name.charAt(0).toUpperCase()}
                  </div>
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-black mb-1 group-hover:underline underline-offset-4">
                  {project.name}
                </h3>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">ID: {project.id}</p>
              </Link>
            ))
          )}
        </div>
      </main>
    </div>
    </AuthenticatedLayout>
  );
}
