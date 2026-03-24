import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AuthenticatedLayout from "../components/AuthenticatedLayout";
import { StatisticsCharts } from "./StatisticsCharts";
import { HamburgerButton } from "../components/ClientLayout";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface StatisticsData {
  total_projects: number;
  total_tasks: number;
  completed_tasks: number;
  pending_tasks: number;
  tasks_by_status: { status: string; count: number }[];
  tasks_by_project: { project: string; count: number }[];
}

async function getStatistics(token: string): Promise<StatisticsData | null> {
  const res = await fetch(`${API_URL}/dashboard/statistics`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export default async function StatisticsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  const stats = await getStatistics(token);

  if (!stats) {
    return (
      <AuthenticatedLayout>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-500">Failed to load statistics.</p>
        </div>
      </AuthenticatedLayout>
    );
  }

  return (
    <AuthenticatedLayout>
      <div className="min-h-screen">
        <header className="glass sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <HamburgerButton />
              <h1 className="text-lg font-bold text-black tracking-tight">
                Statistics
              </h1>
            </div>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-6 py-12">
          <StatisticsCharts data={stats} />
        </main>
      </div>
    </AuthenticatedLayout>
  );
}
