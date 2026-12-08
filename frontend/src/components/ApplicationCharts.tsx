import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { Application } from "../types/application";

interface ApplicationChartsProps {
  applications: Application[];
}

const statuses = [
  { name: "Saved", value: "saved", color: "#94a3b8" },
  { name: "Applied", value: "applied", color: "#60a5fa" },
  { name: "Interview", value: "interview", color: "#facc15" },
  { name: "Offer", value: "offer", color: "#4ade80" },
  { name: "Rejected", value: "rejected", color: "#f87171" },
  { name: "Withdrawn", value: "withdrawn", color: "#c084fc" },
];

export default function ApplicationCharts({
  applications,
}: ApplicationChartsProps) {

  const statusData = statuses
    .map((status) => ({
      name: status.name,
      count: applications.filter(
        (app) => app.status === status.value
      ).length,
      fill: status.color,
    }))
    .filter((item) => item.count > 0);

  const levelData = ["N5", "N4", "N3", "N2", "N1"].map(
    (level) => ({
      level,
      count: applications.filter(
        (app) => app.japanese_level === level
      ).length,
    })
  );

  const otherLevels = applications.filter(
    (app) => !["N5", "N4", "N3", "N2", "N1"].includes(
      app.japanese_level ?? ""
    )
  ).length;

  const jlptData = [
    ...levelData,
    { level: "Other / N/A", count: otherLevels },
  ];

  return (
    <section className="mt-8 grid grid-cols-1 gap-4
                        xl:grid-cols-2">

      <div className="min-w-0 rounded-xl border
                      border-slate-800 bg-slate-900 p-6">

        <h3 className="mb-4 text-lg font-semibold">
          Application Status
        </h3>

        {applications.length === 0 ? (
          <div className="flex h-[280px] items-center
                          justify-center text-slate-400">
            No applications yet.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="count"
                nameKey="name"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                stroke="none"
              />
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}

      </div>

      <div className="min-w-0 rounded-xl border
                      border-slate-800 bg-slate-900 p-6">

        <h3 className="mb-4 text-lg font-semibold">
          JLPT Requirements
        </h3>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={jlptData}>

            <CartesianGrid
              stroke="#334155"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="level"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
              allowDecimals={false}
            />

            <Tooltip />

            <Bar
              dataKey="count"
              name="Applications"
              fill="#60a5fa"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>

    </section>
  );
}