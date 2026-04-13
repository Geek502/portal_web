"use client";

import { useEffect, useState } from "react";

interface Log {
  id: number;
  message: string;
  timestamp: string;
}

interface Service {
  id: number;
  name: string;
  url: string;
  status: string;
  logs: Log[];
}

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/status")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setServices)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500" />
      </div>
    );

  if (error)
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-xl border border-red-800 bg-red-950/50 px-8 py-6 text-center">
          <p className="text-lg font-semibold text-red-400">Error de conexión</p>
          <p className="mt-1 text-sm text-red-300/70">{error}</p>
        </div>
      </div>
    );

  const online = services.filter((s) => s.status === "online").length;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Portal de Monitoreo</h1>
        <p className="mt-1 text-sm text-gray-400">
          {online}/{services.length} servicios operativos
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const isOnline = s.status === "online";
          return (
            <div
              key={s.id}
              className={`rounded-xl border p-5 transition-colors ${
                isOnline
                  ? "border-emerald-800/50 bg-emerald-950/30 hover:border-emerald-700/60"
                  : "border-red-800/50 bg-red-950/30 hover:border-red-700/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{s.name}</h2>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    isOnline ? "bg-emerald-900/60 text-emerald-300" : "bg-red-900/60 text-red-300"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${isOnline ? "bg-emerald-400" : "bg-red-400"}`} />
                  {s.status}
                </span>
              </div>
              <p className="mt-2 truncate text-xs text-gray-500">{s.url}</p>
              {s.logs.length > 0 && (
                <div className="mt-3 border-t border-gray-800 pt-3">
                  <p className="mb-1 text-[10px] uppercase tracking-wider text-gray-600">Últimos logs</p>
                  {s.logs.map((l) => (
                    <p key={l.id} className="truncate text-xs text-gray-400">
                      {l.message}
                    </p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
