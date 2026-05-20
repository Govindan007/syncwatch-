import { useParams } from 'react-router-dom';

import { PageContainer } from '../layouts/PageContainer';

export function RoomPage() {
  const { roomId } = useParams();

  return (
    <PageContainer>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="text-sm font-medium text-cyan-300">Room</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">{roomId ?? 'Pending room'}</h1>
          <div className="mt-6 aspect-video rounded-lg border border-white/10 bg-slate-900" />
        </div>
        <aside className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-base font-semibold text-white">Room details</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Playback and participant controls will be wired when room logic is implemented.
          </p>
        </aside>
      </div>
    </PageContainer>
  );
}
