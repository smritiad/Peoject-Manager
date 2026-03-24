import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import AuthenticatedLayout from "../../components/AuthenticatedLayout";
import { HamburgerButton } from "../../components/ClientLayout";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface Task {
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
  due_date: string | null;
  assigned_user_id: number | null;
  project_id: number;
}

async function getTodayTasks(token: string): Promise<Task[]> {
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

export default async function TodayTasksPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  const tasks = await getTodayTasks(token);

  return (
    <AuthenticatedLayout>
      <div className="min-h-screen">
        <header className="glass sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <HamburgerButton />
              <h1 className="text-lg font-bold text-black tracking-tight">
                Today's Tasks
              </h1>
            </div>
            <div className="glass px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-500">
              {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
            </div>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 gap-4">
            {tasks.length === 0 ? (
              <div className="glass p-16 rounded-3xl text-center border-dashed border-2 border-gray-200">
                <h3 className="text-gray-400 font-medium italic">No tasks due today. Awesome!</h3>
              </div>
            ) : (
              tasks.map((task) => (
                <div key={task.id} className="glass p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-black mb-1">
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-gray-500 text-sm mb-2">{task.description}</p>
                    )}
                    <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                      task.status === "done" ? "bg-green-100 text-green-700" :
                      task.status === "in_progress" ? "bg-yellow-100 text-yellow-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {task.status.replace("_", " ")}
                    </span>
                  </div>
                  <Link href={`/projects/${task.project_id}`} className="text-sm font-bold text-indigo-600 hover:underline">
                    Go to Project →
                  </Link>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </AuthenticatedLayout>
  );
}
