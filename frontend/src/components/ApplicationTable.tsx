import type { Application } from "../types/application";
import StatusBadge from "./StatusBadge";

interface ApplicationTableProps {
  applications: Application[];
  onEdit: (application: Application) => void;
  onDelete: (id: number) => void;
  disabled: boolean;
}

function formatSalary(value: number | null): string {
  if (value === null) return "—";

  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  }).format(value);
}

export default function ApplicationTable({
  applications,
  onEdit,
  onDelete,
  disabled,
}: ApplicationTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl
                    border border-slate-800 bg-slate-900">

      <table className="w-full text-left text-sm">

        <thead className="bg-slate-950 text-slate-400">
          <tr>
            <th className="p-4">Company</th>
            <th className="p-4">Position</th>
            <th className="p-4">Location</th>
            <th className="p-4">Salary / year</th>
            <th className="p-4">JLPT</th>
            <th className="p-4">Status</th>
            <th className="p-4">Applied Date</th>
            <th className="p-4">Actions</th>
            
          </tr>
        </thead>

        <tbody>
          {applications.map((application) => (
            <tr
              key={application.id}
              className="border-t border-slate-800
                         hover:bg-slate-800/50"
            >
              <td className="p-4 font-medium">
                {application.company_name}
              </td>

              <td className="p-4 text-slate-300">
                {application.job_title}
              </td>

              <td className="p-4">
                {application.location ?? "—"}
              </td>

              <td className="p-4 whitespace-nowrap">
                {formatSalary(application.salary_min)}
                {" – "}
                {formatSalary(application.salary_max)}
              </td>

              <td className="p-4">
                {application.japanese_level ?? "—"}
              </td>

              <td className="p-4">
                <StatusBadge status={application.status} />
              </td>
              <td className="p-4">
                {application.applied_at ?? "—"}
              </td>
              <td className="p-4">
  <div className="flex gap-3">

    <button
      disabled={disabled}
      onClick={() => onEdit(application)}
      className="text-blue-400 hover:text-blue-300
                 disabled:opacity-40"
    >
      Edit
    </button>

    <button
      disabled={disabled}
      onClick={() => onDelete(application.id)}
      className="text-red-400 hover:text-red-300
                 disabled:opacity-40"
    >
      Delete
    </button>

  </div>
</td>

            </tr>
          ))}

          {applications.length === 0 && (
            <tr>
              <td
                colSpan={8}
                className="p-10 text-center text-slate-400"
              >
                No applications found.
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}