import { Link, Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="text-lg font-semibold tracking-normal text-white">
            SyncStream
          </Link>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <Link className="transition hover:text-white" to="/rooms/create">
              Create
            </Link>
            <Link className="transition hover:text-white" to="/rooms/join">
              Join
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
