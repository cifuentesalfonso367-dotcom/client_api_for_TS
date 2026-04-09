"use client";

import { useSearch } from "@/hooks/useSearch";

export default function Home() {
  const { query, results, loading, error, setQuery, handleSearch, handleKeyDown } = useSearch();

  return (
    <div className="flex flex-col flex-1 items-center justify-start bg-zinc-50 font-sans dark:bg-zinc-900 min-h-screen px-4 py-16">
      <main className="w-full max-w-2xl flex flex-col gap-8">

        <div className="text-center">
          <h1 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100">
            Buscador Semantico
          </h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400 text-sm">
            Escribe cualquier texto y encontraremos los documentos mas similares usando IA.
          </p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ej: necesito informacion sobre vacas..."
            className="flex-1 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-4 py-3 text-zinc-800 dark:text-zinc-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 px-5 py-3 text-white text-sm font-medium transition-colors"
          >
            {loading ? "Buscando..." : "Buscar"}
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        {results.length > 0 && (
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
              Resultados ({results.length})
            </h2>
            {results.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4 flex justify-between items-center gap-4"
              >
                <p className="text-zinc-700 dark:text-zinc-200 text-sm flex-1">
                  {item.text}
                </p>
                <span className="shrink-0 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                  {item.similarity}
                </span>
              </div>
            ))}
          </div>
        )}

        {!loading && results.length === 0 && query && !error && (
          <p className="text-center text-zinc-400 text-sm">
            No se encontraron resultados.
          </p>
        )}
      </main>
    </div>
  );
}
