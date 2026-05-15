export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 shadow-lg shadow-black/20">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-10 w-10 text-cyan-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v4" />
            <path d="M12 18v4" />
            <path d="M4.93 4.93l2.83 2.83" />
            <path d="M16.24 16.24l2.83 2.83" />
            <path d="M2 12h4" />
            <path d="M18 12h4" />
            <path d="M4.93 19.07l2.83-2.83" />
            <path d="M16.24 7.76l2.83-2.83" />
            <circle cx="12" cy="12" r="3.5" />
          </svg>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Coming Soon
        </h1>
        <p className="max-w-md text-sm leading-6 text-white/70 sm:text-base">
          We’re working on something new. Check back soon for the launch.
        </p>
      </div>
    </main>
  );
}
