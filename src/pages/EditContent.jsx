import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditContent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    is_tv: false,
    title: "",
    director: "",
    genre: "",
    platform: "Netflix",
    status: "wishlist",
    total_episodes: 1,
    episodes_watched: 0,
    rating: "",
    review: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/movies/${id}/`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setForm({
          is_tv: (data.total_episodes || 0) > 1,
          title: data.title || "",
          director: data.director || "",
          genre: data.genre || "",
          platform: data.platform || "Netflix",
          status: (data.status || "wishlist").toLowerCase(),
          total_episodes: data.total_episodes || 1,
          episodes_watched: data.watched_episodes || 0,
          rating: data.rating || "",
          review: data.review || "",
        });
      } catch (err) {
        setError(err.message || "Failed to fetch");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const submit = async () => {
      setSubmitting(true);
      setSubmitError(null);
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/movies/${id}/update/`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: form.title,
            director: form.director,
            genre: form.genre,
            platform: form.platform,
            status: (form.status || '').toLowerCase(),
            total_episodes: form.total_episodes || 1,
            watched_episodes: form.episodes_watched || 0,
            rating: form.rating || null,
            review: form.review || "",
          }),
        });
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(errText || `HTTP ${res.status}`);
        }
        toast.success("Movie/Show updated successfully!");
        setTimeout(() => navigate("/"), 1500);
      } catch (err) {
        toast.error(err.message || "Failed to update");
        setSubmitError(err.message || "Failed to update");
      } finally {
        setSubmitting(false);
      }
    };
    submit();
  };

  if (loading) return <div className="py-12 text-center text-gray-500">Loading...</div>;
  if (error) return <div className="py-12 text-center text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-xl mx-auto">
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
      <button
        className="mb-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full p-2 transition flex items-center gap-2 shadow"
        onClick={() => navigate(-1)}
        type="button"
        aria-label="Back"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        <span className="font-semibold">Back</span>
      </button>
      <div className="bg-gradient-to-r from-purple-700 to-pink-600 rounded-t-xl p-6 text-white shadow-xl flex items-center gap-3">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        <h2 className="text-2xl font-extrabold tracking-tight">Edit Movie / TV Show</h2>
      </div>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-b-xl shadow-xl flex flex-col gap-5">
        <div className="relative">
          <input
            type="text"
            placeholder="Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border p-3 pl-10 rounded w-full focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 01-8 0" /></svg>
          </span>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Director"
            value={form.director}
            onChange={(e) => setForm({ ...form, director: e.target.value })}
            className="border p-3 pl-10 rounded w-full focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 17v-6m0 0V7m0 4h4m-4 0H8" /></svg>
          </span>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Genre"
            value={form.genre}
            onChange={(e) => setForm({ ...form, genre: e.target.value })}
            className="border p-3 pl-10 rounded w-full focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 21l3-2 3 2-.75-4" /></svg>
          </span>
        </div>
        <div className="relative">
          <select
            value={form.platform}
            onChange={(e) => setForm({ ...form, platform: e.target.value })}
            className="border p-3 pl-10 rounded w-full focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition bg-white"
          >
            <option>Netflix</option>
            <option>Prime</option>
            <option>Hotstar</option>
            <option>Other</option>
          </select>
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a5 5 0 00-10 0v2" /></svg>
          </span>
        </div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.is_tv}
            onChange={(e) => setForm({ ...form, is_tv: e.target.checked })}
            className="accent-purple-600"
          />
          <span className="text-purple-700 font-medium">Is TV Show</span>
        </label>
        {form.is_tv && (
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="Total Episodes"
              value={form.total_episodes}
              onChange={(e) => setForm({ ...form, total_episodes: e.target.value })}
              className="border p-3 rounded w-full focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
            />
            <input
              type="number"
              placeholder="Episodes Watched"
              value={form.episodes_watched}
              onChange={(e) => setForm({ ...form, episodes_watched: e.target.value })}
              className="border p-3 rounded w-full focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition"
            />
          </div>
        )}
        <div className="relative">
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="border p-3 pl-10 rounded w-full focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition bg-white"
          >
            <option value="wishlist">Wishlist</option>
            <option value="watching">Watching</option>
            <option value="completed">Completed</option>
            <option value="dropped">Dropped</option>
          </select>
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4" /></svg>
          </span>
        </div>
        <div className="relative">
          <input
            type="number"
            placeholder="Rating (1-5)"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
            className="border p-3 pl-10 rounded w-full focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
          </span>
        </div>
        <div className="relative">
          <textarea
            placeholder="Review (optional)"
            value={form.review}
            onChange={(e) => setForm({ ...form, review: e.target.value })}
            className="border p-3 pl-10 rounded w-full focus:border-green-500 focus:ring-2 focus:ring-green-200 transition resize-none min-h-[80px]"
          />
          <span className="absolute left-3 top-3 text-green-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 14h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8a9 9 0 1118 0z" /></svg>
          </span>
        </div>
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-purple-500 text-white py-3 rounded font-bold shadow-lg hover:scale-[1.03] transition-all disabled:opacity-60"
          disabled={submitting}
        >
          <span className="inline-flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Update
          </span>
        </button>
        {submitError && <p className="text-red-500 mt-2">Error: {submitError}</p>}
      </form>
    </div>
  );
}
