import SearchMovies from "./components/SearchMovies";

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6">Поиск фильмов</h1>
      <SearchMovies />
    </main>
  );
}
    