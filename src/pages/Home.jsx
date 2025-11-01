import { useEffect, useState } from "react";
import { getContents } from "../utils/contentStore";
import { Link } from "react-router-dom";
import ContentCard from "../components/ContentCard";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [contents, setContents] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setContents(getContents());
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("http://127.0.0.1:8000/api/movies/");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        const mapped = data.map((m) => ({
          id: m.id,
          title: m.title,
          genre: m.genre || "-",
          platform: m.platform || "-",
          status:
            m.status && typeof m.status === "string"
              ? m.status
                  .split(" ")
                  .map((w) => w[0].toUpperCase() + w.slice(1))
                  .join(" ")
              : "Unknown",
          rating: m.rating,
          review: m.review,
          image: m.image,
          created_at: m.created_at,
          is_tv: m.total_episodes && Number(m.total_episodes) > 1,
          total_episodes: m.total_episodes,
          episodes_watched: m.watched_episodes,
        }));

        setContents(mapped);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const filteredContents = contents.filter((c) => {
    if (filter === "all") return true;
    if (filter === "movies") return !c.is_tv;
    if (filter === "tv") return c.is_tv;
    return true;
  });

  return (
    <div>
      <div className="bg-gradient-to-r from-purple-700 to-pink-600 rounded-xl p-8 mb-12 text-white shadow-xl">
        <h2 className="text-4xl font-extrabold mb-3 tracking-tight">Your Collection</h2>
        <p className="text-purple-100 text-lg">Manage your favorite movies and TV shows</p>
        <div className="flex gap-4 mt-6">
          <div className="bg-white/20 rounded-lg px-4 py-2 backdrop-blur-sm">
            <p className="text-sm text-purple-100">Total Movies</p>
            <p className="text-2xl font-bold">{contents.filter(c => !c.is_tv).length}</p>
          </div>
          <div className="bg-white/20 rounded-lg px-4 py-2 backdrop-blur-sm">
            <p className="text-sm text-purple-100">Total Shows</p>
            <p className="text-2xl font-bold">{contents.filter(c => c.is_tv).length}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 mb-8">
        <button
          className={`px-4 py-2 rounded-full transition-colors font-semibold ${filter === "all" ? "bg-purple-600 text-white shadow" : "bg-purple-100 text-purple-700 hover:bg-purple-200"}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`px-4 py-2 rounded-full transition-colors font-semibold ${filter === "movies" ? "bg-purple-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          onClick={() => setFilter("movies")}
        >
          Movies
        </button>
        <button
          className={`px-4 py-2 rounded-full transition-colors font-semibold ${filter === "tv" ? "bg-purple-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          onClick={() => setFilter("tv")}
        >
          TV Shows
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-gray-500">Loading...</div>
      ) : error ? (
        <div className="py-12 text-center text-red-500">Error: {error}</div>
      ) : filteredContents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
          <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="4" y="7" width="16" height="13" rx="2" strokeWidth="2" />
            <path d="M8 3l4 4 4-4" strokeWidth="2" />
          </svg>
          <p className="text-xl font-semibold mb-2">No content found</p>
          <p className="mb-4">Start by adding a movie or TV show to your collection.</p>
          <Link to="/add" className="px-6 py-2 rounded bg-purple-600 text-white hover:bg-purple-700 transition">Add Content</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredContents.map((c) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Link to={`/content/${c.id}`}>
                  <ContentCard data={c} />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
