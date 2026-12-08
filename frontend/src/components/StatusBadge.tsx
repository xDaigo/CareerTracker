import type {
  ApplicationStatus,
} from "../types/application";

interface StatusBadgeProps {
  status: ApplicationStatus;
}

const statusStyles: Record<ApplicationStatus, string> = {
  saved: "bg-slate-700 text-slate-300",
  applied: "bg-blue-500/10 text-blue-400",
  interview: "bg-yellow-500/10 text-yellow-400",
  offer: "bg-green-500/10 text-green-400",
  rejected: "bg-red-500/10 text-red-400",
  withdrawn: "bg-purple-500/10 text-purple-400",
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs
                  font-medium capitalize
                  ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}