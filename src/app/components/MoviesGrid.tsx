import React from "react";
import Link from "next/link";

interface MoviesGridProps {
  movies: any[];
  imageBase: string;
}

export function MoviesGrid({ movies, imageBase }: MoviesGridProps) {
  if (!movies.length) return null;

  return (
    <section className="mt-12">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">Фильмы</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <Link
            href={`/movie/${movie.id}`}
            key={movie.id}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden"
          >
            {movie.poster_path ? (
              <img
                src={`${imageBase}${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-72 object-cover"
              />
            ) : (
              <div className="w-full h-72 bg-gray-300 flex items-center justify-center text-gray-500">
                Нет постера
              </div>
            )}
            <div className="p-3">
              <h3 className="text-lg font-semibold line-clamp-1">{movie.title}</h3>
              <p className="text-sm text-gray-500">{movie.release_date || "—"}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
