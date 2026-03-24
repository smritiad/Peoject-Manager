import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { TaskList } from "./TaskList";
import { CreateTaskForm } from "./CreateTaskForm";
import AuthenticatedLayout from "../../components/AuthenticatedLayout";
import { HamburgerButton } from "../../components/ClientLayout";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";//backend fetch

interface Project {
  id: number;
  name: string;
  owner_id: number;
}

interface Task {   //typescript
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
  due_date: string | null;
  assigned_user_id: number | null;
  project_id: number;
}

async function getProject(projectId: string, token: string): Promise<Project | null> {
  const res = await fetch(`${API_URL}/projects/${projectId}`, {  // backend project fetch
    headers: {
      Authorization: `Bearer ${token}`, //valid token check
    },
    cache: "no-store",
  });

  if (!res.ok) {  //error 
    return null;
  }

  return res.json();
}

async function getTasks(projectId: string, token: string): Promise<Task[]> {
  const res = await fetch(`${API_URL}/projects/${projectId}/tasks`, {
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

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");  //token expire after sometime
  }

  const project = await getProject(id, token);

  if (!project) {
    notFound();
  }

  const tasks = await getTasks(id, token);

  return (
    <AuthenticatedLayout>
    <div className="min-h-screen">
      <header className="glass sticky top-0 z-50 border-b border-gray-100 shadow-none">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <HamburgerButton />
          <Link
            href="/dashboard"
            className="p-2 hover:bg-white/50 rounded-xl transition-all text-gray-400 hover:text-black active:scale-90"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Project</span>
            <h1 className="text-lg font-bold text-black leading-none">
              {project.name}
            </h1>
          </div>
          <div className="ml-auto glass px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-500">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="glass p-8 rounded-3xl sticky top-28">
              <h2 className="text-xl font-bold text-black mb-6">
                Add Task
              </h2>
              <CreateTaskForm projectId={project.id} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-bold text-black mb-8">
              Tasks
            </h2>
            <TaskList tasks={tasks} projectId={project.id} />
          </div>
        </div>
      </main>
    </div>
    </AuthenticatedLayout>
  );
}
