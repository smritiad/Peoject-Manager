"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

interface StatisticsData {
  total_projects: number;
  total_tasks: number;
  completed_tasks: number;
  pending_tasks: number;
  tasks_by_status: { status: string; count: number }[];
  tasks_by_project: { project: string; count: number }[];
}

const COLORS = ['#000000', '#6b7280', '#d1d5db', '#f3f4f6'];

export function StatisticsCharts({ data }: { data: StatisticsData }) {
  const statusData = data.tasks_by_status.map(d => ({
    name: d.status.replace("_", " ").toUpperCase(),
    value: d.count
  }));

  const projectData = data.tasks_by_project.map(d => ({
    name: d.project,
    tasks: d.count
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Overview Cards */}
      <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass p-6 rounded-2xl">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Projects</p>
          <p className="text-4xl font-black text-black">{data.total_projects}</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Total Tasks</p>
          <p className="text-4xl font-black text-black">{data.total_tasks}</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Completed</p>
          <p className="text-4xl font-black text-black">{data.completed_tasks}</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Pending</p>
          <p className="text-4xl font-black text-black">{data.pending_tasks}</p>
        </div>
      </div>

      {/* Task Status Pie Chart */}
      <div className="glass p-8 rounded-3xl h-96 flex flex-col">
        <h3 className="text-xl font-bold text-black mb-6">Task Status Distribution</h3>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tasks by Project Bar Chart */}
      <div className="glass p-8 rounded-3xl h-96 flex flex-col">
        <h3 className="text-xl font-bold text-black mb-6">Tasks by Project</h3>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip
                cursor={{ fill: '#f9fafb' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="tasks" fill="#000000" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
