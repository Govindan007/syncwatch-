import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PageContainer } from '../layouts/PageContainer';

export function JoinRoomPage() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-medium uppercase tracking-wide text-cyan-300">Join room</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Enter a watch room</h1>
        <div className="mt-8 space-y-5 rounded-lg border border-white/10 bg-white/[0.03] p-5">
          <Input label="Room ID" placeholder="Paste room ID" />
          <Input label="Room password" placeholder="Optional" type="password" />
          <Button disabled>Join room</Button>
        </div>
      </div>
    </PageContainer>
  );
}
