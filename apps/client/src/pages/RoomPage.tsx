import { useParams } from 'react-router-dom';

export function RoomPage() {
  const { roomId } = useParams();

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10">
      <p className="text-sm font-medium text-cyan-300">Room</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">{roomId}</h1>
    </section>
  );
}
