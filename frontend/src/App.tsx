import { useEffect, useState } from "react";


import type {
  Application,
  ApplicationPayload,
} from "./types/application";

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "./services/api";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import ApplicationTable from "./components/ApplicationTable";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationFilters from "./components/ApplicationFilters";
import type { Filters } from "./components/ApplicationFilters";
import ApplicationCharts from "./components/ApplicationCharts";
import { exportApplicationsToCsv } from "./utils/exportCsv";

const initialFilters: Filters = {
  search: "",
  status: "",
  location: "",
  japanese_level: "",
  salary_min: "",
};

function App() {
  const [applications, setApplications] =
    useState<Application[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false);

  const [filters, setFilters] =
  useState<Filters>(initialFilters);
  

  const [showForm, setShowForm] = useState(false);

  const [editingApplication, setEditingApplication] =
    useState<Application | null>(null);

  useEffect(() => {
    getApplications()
      .then(setApplications)
      .catch(() => setError("Unable to load applications"))
      .finally(() => setLoading(false));
  }, []);

  function handleAdd() {
    setActionError("");
    setEditingApplication(null);
    setShowForm(true);
  }

  function handleEdit(application: Application) {
    setActionError("");
    setEditingApplication(application);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingApplication(null);
    setActionError("");
  }

  async function handleSave(data: ApplicationPayload) {
    setActionError("");
    setBusy(true);

    try {
      if (editingApplication) {
        const updated = await updateApplication(
          editingApplication.id,
          data
        );

        setApplications((previous) =>
          previous.map((item) =>
            item.id === updated.id ? updated : item
          )
        );
      } else {
        const created = await createApplication(data);

        setApplications((previous) => [
          created,
          ...previous,
        ]);
      }

      setShowForm(false);
      setEditingApplication(null);

    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Unable to save application"
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    setActionError("");
    setBusy(true);

    try {
      await deleteApplication(id);

      setApplications((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Unable to delete application"
      );
    } finally {
      setBusy(false);
    }
  }
  const filteredApplications = applications.filter((app) => {
  const search = filters.search.trim().toLowerCase();

  const matchesSearch =
    app.company_name.toLowerCase().includes(search) ||
    app.job_title.toLowerCase().includes(search);

  const matchesStatus =
    !filters.status || app.status === filters.status;

  const matchesLocation =
    !filters.location ||
    (app.location ?? "").toLowerCase().includes(
      filters.location.trim().toLowerCase()
    );

  const matchesLevel =
    !filters.japanese_level ||
    app.japanese_level === filters.japanese_level;

  const matchesSalary =
    !filters.salary_min ||
    (
      app.salary_min !== null &&
      app.salary_min >= Number(filters.salary_min)
    );

  return (
    matchesSearch &&
    matchesStatus &&
    matchesLocation &&
    matchesLevel &&
    matchesSalary
  );
});
  const applied = applications.filter(
    (app) => app.status === "applied"
  ).length;

  const interviews = applications.filter(
    (app) => app.status === "interview"
  ).length;

  const offers = applications.filter(
    (app) => app.status === "offer"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "rejected"
  ).length;

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">

      <Sidebar />

      <main className="min-w-0 flex-1 p-6 lg:p-8">

        <header id="overview" className="mb-8">
          <h2 className="text-3xl font-bold">
            Dashboard
          </h2>

          <p className="mt-2 text-slate-400">
            Manage and track your job applications.
          </p>
        </header>

        {loading && <p>Loading applications...</p>}

        {error && (
          <p className="rounded-lg bg-red-500/10 p-4 text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <section className="grid grid-cols-1 gap-4
                                sm:grid-cols-2 xl:grid-cols-5">

              <StatCard
                title="Total Applications"
                value={applications.length}
                color="text-blue-400"
              />

              <StatCard
                title="Applied"
                value={applied}
                color="text-purple-400"
              />

              <StatCard
                title="Interviews"
                value={interviews}
                color="text-yellow-400"
              />

              <StatCard
                title="Offers"
                value={offers}
                color="text-green-400"
              />

              <StatCard
                title="Rejected"
                value={rejected}
                color="text-red-400"
              />

            </section>

            <ApplicationCharts applications={applications} />

            <section id="applications" className="mt-10">

              <div className="mb-4 flex flex-wrap
                              items-center justify-between gap-3">

                <h2 className="text-xl font-semibold">
                  Job Applications
                </h2>

                <div className="flex flex-wrap gap-3">

  <button
    onClick={() =>
      exportApplicationsToCsv(filteredApplications)
    }
    disabled={filteredApplications.length === 0}
    className="rounded-lg border border-slate-700
               px-4 py-2 text-slate-300
               hover:bg-slate-800
               disabled:opacity-50"
  >
    Export CSV
  </button>

  <button
    onClick={handleAdd}
    disabled={busy || showForm}
    className="rounded-lg bg-blue-600 px-4 py-2
               text-white hover:bg-blue-500
               disabled:opacity-50"
  >
    + Add Application
  </button>

</div>

              </div>

              {actionError && (
                <p role="alert"
                   className="mb-4 rounded-lg bg-red-500/10
                              p-4 text-red-400">
                  {actionError}
                </p>
              )}

              {showForm && (
                <ApplicationForm
                  key={editingApplication?.id ?? "new"}
                  application={editingApplication ?? undefined}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  busy={busy}
                />
              )}

          <ApplicationFilters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(initialFilters)}
          />

          <p className="mb-3 text-sm text-slate-400">
            Showing {filteredApplications.length} of{" "}
            {applications.length} applications
          </p>

          <ApplicationTable
            applications={filteredApplications}
            onEdit={handleEdit}
            onDelete={handleDelete}
            disabled={busy || showForm}
/>

            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default App;