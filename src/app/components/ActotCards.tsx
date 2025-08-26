import React from "react";

interface ActorCardProps {
  actor: any;
  imageBase: string;
}

export function ActorCard({ actor, imageBase }: ActorCardProps) {
  return (
    <>
      <h1 className="text-5xl font-extrabold text-indigo-700 mb-10 tracking-tight drop-shadow-sm">
        {actor.name}
      </h1>

      <section className="flex flex-col md:flex-row gap-12">
        {actor.profile_path ? (
          <img
            src={`${imageBase}${actor.profile_path}`}
            alt={actor.name}
            className="rounded-3xl h-[450px] shadow-xl w-full max-w-sm object-cover hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full max-w-sm h-[450px] bg-gray-300 rounded-3xl flex items-center justify-center text-gray-600 text-xl font-semibold">
            Нет фото
          </div>
        )}

        <div className="flex flex-col text-gray-800">
          <p className="mb-4 text-lg">
            <span className="font-semibold text-indigo-600">Дата рождения:</span>{" "}
            {actor.birthday || "—"}
          </p>
          {actor.place_of_birth && (
            <p className="mb-4 text-lg">
              <span className="font-semibold text-indigo-600">Место рождения:</span>{" "}
              {actor.place_of_birth}
            </p>
          )}
          {actor.biography && (
            <p className="text-gray-700 leading-relaxed">{actor.biography}</p>
          )}
        </div>
      </section>
    </>
  );
}
