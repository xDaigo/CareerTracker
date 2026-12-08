import type { Application } from "../types/application";

function escapeCsv(value: string | number | null): string {
  let text = String(value ?? "");

  // Prevent spreadsheet formula injection
  if (
    typeof value === "string" &&
    /^\s*[=+\-@\t\r\n]/.test(text)
  ) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

export function exportApplicationsToCsv(
  applications: Application[]
): void {
  const headers = [
    "ID",
    "Company",
    "Position",
    "Location",
    "Minimum Salary",
    "Maximum Salary",
    "JLPT",
    "Status",
    "Applied Date",
    "Job URL",
    "Notes",
  ];

  const rows = applications.map((app) => [
    app.id,
    app.company_name,
    app.job_title,
    app.location,
    app.salary_min,
    app.salary_max,
    app.japanese_level,
    app.status,
    app.applied_at,
    app.job_url,
    app.notes,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\r\n");

  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "careertrack-applications.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}