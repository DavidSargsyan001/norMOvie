import "./globals.css"; // Подключение Tailwind
import { ReactNode } from "react";

export const metadata = {
  title: "Movie App",
  description: "Поиск фильмов и актёров на TMDB",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-indigo-700 text-white p-6 shadow-md">
          <h1 className="text-2xl font-bold text-center">Movie App</h1>
        </header>
        <main>{children}</main>
        <footer className="bg-indigo-700 text-white p-4 text-center mt-10">
          © 2025 Movie App
        </footer>
      </body>
    </html>
  );
}
