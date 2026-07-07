import { Link } from 'react-router-dom';

function LandingPage({ appRoutes }) {
  const totalProjects = appRoutes.length;

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-5 py-8 text-slate-100 sm:px-8 sm:py-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_25%),linear-gradient(to_bottom,rgba(15,23,42,0.88),rgba(2,6,23,0.98))]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 md:gap-14">
        <header className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/90">Project Showcase</p>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">MISC HUB</h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                A focused set of creative tools and pages. Explore each experience through the cards below.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-200">
                Curated Collection
              </span>
              <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
                {totalProjects} Live Pages
              </span>
            </div>
          </div>
        </header>

        <div className="grid-background rounded-3xl border border-white/10 bg-slate-900/40 p-4 backdrop-blur-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-4 px-2">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-300">Launch Board</p>
            <p className="text-xs text-slate-400">Select a tile to open a page</p>
          </div>

          <div className="flex flex-row flex-wrap items-center justify-center gap-6">
            {appRoutes.map((route) => (
              <div key={route.path}>
                <Link to={route.path}>
                  <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:bg-white/10 hover:shadow-2xl hover:shadow-cyan-950/20">
                    <img className="h-54 w-96 rounded-2xl object-cover" src={route.image} alt={route.name} />
                    <div className="mt-4 space-y-1">
                      <p className="text-lg font-semibold text-white">{route.name}</p>
                      <p className="text-sm text-slate-400">{route.category}</p>
                      <p className="text-sm leading-6 text-slate-300">{route.description}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default LandingPage;
