export default function Sidebar() {
  return (
    <aside className="w-full border-b border-slate-800
                      bg-slate-950 p-6
                      lg:w-64 lg:shrink-0 lg:border-b-0
                      lg:border-r">

      <h1 className="text-2xl font-bold text-blue-400">
        CareerTrack
      </h1>

      <p className="mt-1 text-sm text-slate-400">
        Job Application Manager
      </p>

      <nav className="mt-10 space-y-2">

        <a
          href="#overview"
          className="block rounded-lg bg-blue-600/10
                     px-4 py-3 text-blue-400"
        >
          Dashboard
        </a>

        <a
          href="#applications"
          className="block rounded-lg px-4 py-3
                     text-slate-400 hover:bg-slate-800
                     hover:text-white"
        >
          Applications
        </a>

      </nav>

      <p className="mt-10 text-xs text-slate-500">
        CareerTrack v0.1.0
      </p>

    </aside>
  );
}