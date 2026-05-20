import { useNavigate } from 'react-router-dom';

import { Button } from '../components/ui/Button';
import { PageContainer } from '../layouts/PageContainer';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <PageContainer className="flex min-h-[calc(100vh-4rem)] items-center">
      <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-cyan-300">SyncStream</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-white md:text-6xl">
            Watch together, perfectly in sync.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Create or join a room for synchronized YouTube, MP4, and HLS watch parties.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => navigate('/rooms/create')}>Create room</Button>
            <Button onClick={() => navigate('/rooms/join')} variant="secondary">
              Join room
            </Button>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-cyan-950/20">
          <div className="aspect-video rounded-md border border-white/10 bg-slate-900" />
          <div className="mt-5 grid gap-3">
            <div className="h-3 w-2/3 rounded-full bg-white/15" />
            <div className="h-3 w-1/2 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
