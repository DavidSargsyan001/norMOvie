import React from "react";

interface MoviePageProps {
  params: { id: string };
}

const API_KEY = "9b702a6b89b0278738dab62417267c49";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default async function MoviePage({ params }: MoviePageProps) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${params.id}?api_key=${API_KEY}&language=ru-RU`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    return (
      <div className="p-10 text-center text-red-500">
        Ошибка загрузки фильма
      </div>
    );
  }

  const movie = await res.json();

  return (
    <main className="max-w-5xl mx-auto my-10 py-8 px-6 bg-white rounded-3xl shadow-2xl ring-1 ring-gray-200">
      <h1 className="text-5xl font-extrabold text-indigo-700 mb-8">
        {movie.title}
      </h1>

      <div className="flex flex-col md:flex-row gap-10">
        {movie.poster_path ? (
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="rounded-3xl h-[500px] w-full max-w-sm object-cover shadow-xl hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full max-w-sm h-[500px] bg-gray-300 flex items-center justify-center text-gray-600 text-xl font-semibold">
            Нет постера
          </div>
        )}

        <div className="flex flex-col text-gray-800">
          <p className="mb-4 text-lg">
            <span className="font-semibold text-indigo-600">Дата выхода:</span>{" "}
            {movie.release_date || "—"}
          </p>
          {movie.runtime && (
            <p className="mb-4 text-lg">
              <span className="font-semibold text-indigo-600">Длительность:</span>{" "}
              {movie.runtime} мин
            </p>
          )}
          {movie.genres && movie.genres.length > 0 && (
            <p className="mb-4 text-lg">
              <span className="font-semibold text-indigo-600">Жанры:</span>{" "}
              {movie.genres.map((g: any) => g.name).join(", ")}
            </p>
          )}
          {movie.overview && (
            <p className="text-gray-700 leading-relaxed">{movie.overview}</p>
          )}
        </div>
      </div>
    </main>
  );
}
