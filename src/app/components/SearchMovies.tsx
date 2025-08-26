"use client";

import { useState } from "react";
import Link from "next/link";

const API_KEY = "9b702a6b89b0278738dab62417267c49";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface Actor {
  id: number;
  name: string;
  profile_path: string | null;
  known_for: any[];
}

export default function SearchActors() {
  const [query, setQuery] = useState("");
  const [actors, setActors] = useState<Actor[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/person?api_key=${API_KEY}&language=ru-RU&query=${encodeURIComponent(
          query
        )}`
      );
      const data = await res.json();
      setActors(data.results || []);
    } catch (err) {
      console.error("Ошибка поиска актёров:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-10">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 max-w-lg mx-auto"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Найти актёра..."
          className="flex-1 px-4 py-2 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
        >
          Найти
        </button>
      </form>

      {loading && <p className="text-center text-gray-500 mt-4">Загрузка...</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mt-8">
        {actors.map((actor) => (
          <Link
            href={`/actor/${actor.id}`}
            key={actor.id}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden"
          >
            {actor.profile_path ? (
              <img
                src={`${IMAGE_BASE_URL}${actor.profile_path}`}
                alt={actor.name}
                className="w-full h-72 object-cover"
              />
            ) : (
              <div className="w-full h-72 bg-gray-300 flex items-center justify-center text-gray-500">
                Нет фото
              </div>
            )}
            <div className="p-3">
              <h3 className="text-lg font-semibold line-clamp-1">
                {actor.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
  