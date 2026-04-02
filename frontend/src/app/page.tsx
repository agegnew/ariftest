export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
          Arif
        </h1>
        <p className="text-lg text-zinc-400">
          Your project is up and running.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-2xl w-full">
        <a
          href="http://localhost:10004/health"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition-all hover:border-blue-500/50 hover:bg-zinc-900"
        >
          <h2 className="text-sm font-semibold text-zinc-200 group-hover:text-blue-400">
            API Server
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            Port 10004
          </p>
        </a>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h2 className="text-sm font-semibold text-zinc-200">Database</h2>
          <p className="mt-1 text-xs text-zinc-500">
            postgresql on port 10005
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h2 className="text-sm font-semibold text-zinc-200">Frontend</h2>
          <p className="mt-1 text-xs text-zinc-500">
            Next.js + Tailwind CSS
          </p>
        </div>
      </div>

      <a
        href="/users"
        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
      >
        Manage Users →
      </a>

      <p className="text-xs text-zinc-600">
        Scaffolded by LTS-OS
      </p>
    </main>
  );
}
