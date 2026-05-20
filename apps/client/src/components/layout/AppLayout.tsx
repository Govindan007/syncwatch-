import { Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <Outlet />
    </main>
  );
}
