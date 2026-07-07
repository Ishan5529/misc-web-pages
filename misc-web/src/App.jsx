import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { appRoutes } from './routes';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
              <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-5xl flex-col justify-center gap-10">
                <div className="space-y-3">
                  <h1 className="text-2xl font-bold uppercase text-blue-300">MISC HUB</h1>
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
            </main>
          }
        />
        {appRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;