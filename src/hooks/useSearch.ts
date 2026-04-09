import { useState } from "react";
import { ApiResponse, ResultItem } from "@/app/types";

type UseSearchReturn = {
  query: string;
  results: ResultItem[];
  loading: boolean;
  error: string;
  setQuery: (value: string) => void;
  handleSearch: () => Promise<void>;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
};

export function useSearch(): UseSearchReturn {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<ResultItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function handleSearch(): Promise<void> {
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch("/api/embed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error("El servidor respondió con un error.");
      }

      const data: ApiResponse = await response.json();
      setResults(data.results);
    } catch (err) {
      setError("Ocurrió un error al conectar con el servidor. Intenta de nuevo.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === "Enter") handleSearch();
  }

  return { query, results, loading, error, setQuery, handleSearch, handleKeyDown };
}
