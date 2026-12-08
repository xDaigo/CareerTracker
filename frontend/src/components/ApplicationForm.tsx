import type { FormEvent } from "react";

import type {
  Application,
  ApplicationPayload,
  ApplicationStatus,
} from "../types/application";

interface ApplicationFormProps {
  application?: Application;
  onSave: (data: ApplicationPayload) => void;
  onCancel: () => void;
  busy: boolean;
}

const inputStyle =
  "mt-1 w-full rounded-lg border border-slate-700 " +
  "bg-slate-950 p-3 text-slate-200 " +
  "focus:border-blue-500 focus:outline-none";

export default function ApplicationForm({
  application,
  onSave,
  onCancel,
  busy,
}: ApplicationFormProps) {

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const text = (name: string) =>
      String(form.get(name) ?? "").trim();

    const data: ApplicationPayload = {
      company_name: text("company_name"),
      job_title: text("job_title"),
      location: text("location") || null,

      salary_min: text("salary_min")
        ? Number(text("salary_min"))
        : null,

      salary_max: text("salary_max")
        ? Number(text("salary_max"))
        : null,

      japanese_level: text("japanese_level") || null,
      status: text("status") as ApplicationStatus,
      job_url: text("job_url") || null,
      notes: text("notes") || null,
      applied_at: text("applied_at") || null,
    };

    if (!data.company_name || !data.job_title) {
      alert("Company and job title are required.");
      return;
    }

    if (
      data.salary_min !== null &&
      data.salary_max !== null &&
      data.salary_min > data.salary_max
    ) {
      alert("Minimum salary cannot exceed maximum salary.");
      return;
    }

    onSave(data);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-xl border border-slate-800
                 bg-slate-900 p-6"
    >
      <h2 className="mb-6 text-xl font-semibold">
        {application ? "Edit Application" : "Add Application"}
      </h2>

      <fieldset
        disabled={busy}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <label className="text-sm">
          Company Name *
          <input
            name="company_name"
            required
            maxLength={150}
            defaultValue={application?.company_name ?? ""}
            className={inputStyle}
          />
        </label>

        <label className="text-sm">
          Job Title *
          <input
            name="job_title"
            required
            maxLength={150}
            defaultValue={application?.job_title ?? ""}
            className={inputStyle}
          />
        </label>

        <label className="text-sm">
          Location
          <input
            name="location"
            maxLength={150}
            defaultValue={application?.location ?? ""}
            className={inputStyle}
          />
        </label>

        <label className="text-sm">
          Japanese Level
          <select
            name="japanese_level"
            defaultValue={application?.japanese_level ?? ""}
            className={inputStyle}
          >
            <option value="">Not specified</option>
            <option value="N5">N5</option>
            <option value="N4">N4</option>
            <option value="N3">N3</option>
            <option value="N2">N2</option>
            <option value="N1">N1</option>
          </select>
        </label>

        <label className="text-sm">
          Minimum Salary (JPY/year)
          <input
            name="salary_min"
            type="number"
            min="0"
            step="1"
            defaultValue={application?.salary_min ?? ""}
            className={inputStyle}
          />
        </label>

        <label className="text-sm">
          Maximum Salary (JPY/year)
          <input
            name="salary_max"
            type="number"
            min="0"
            step="1"
            defaultValue={application?.salary_max ?? ""}
            className={inputStyle}
          />
        </label>

        <label className="text-sm">
          Status
          <select
            name="status"
            defaultValue={application?.status ?? "saved"}
            className={inputStyle}
          >
            <option value="saved">Saved</option>
            <option value="applied">Applied</option>
            <option value="interview">Interview</option>
            <option value="offer">Offer</option>
            <option value="rejected">Rejected</option>
            <option value="withdrawn">Withdrawn</option>
          </select>
        </label>

        <label className="text-sm">
          Application Date
          <input
            name="applied_at"
            type="date"
            defaultValue={application?.applied_at ?? ""}
            className={inputStyle}
          />
        </label>

        <label className="text-sm md:col-span-2">
          Job URL
          <input
            name="job_url"
            type="url"
            defaultValue={application?.job_url ?? ""}
            className={inputStyle}
          />
        </label>

        <label className="text-sm md:col-span-2">
          Notes
          <textarea
            name="notes"
            rows={4}
            defaultValue={application?.notes ?? ""}
            className={inputStyle}
          />
        </label>

        <div className="flex justify-end gap-3 md:col-span-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg bg-slate-700 px-5 py-2"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2
                       text-white hover:bg-blue-500
                       disabled:opacity-50"
          >
            {busy ? "Saving..." : "Save Application"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}