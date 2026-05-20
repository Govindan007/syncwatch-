export function HomePage() {
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-12">
      <p className="text-sm font-medium uppercase tracking-wide text-cyan-300">SyncStream</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-white md:text-6xl">
        Watch together, perfectly in sync.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
        The monorepo is ready for the room, playback, and realtime features defined in the
        architecture docs.
      </p>
    </section>
  );
}
