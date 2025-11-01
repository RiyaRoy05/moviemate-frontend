import { useParams, Link, useNavigate } from "react-router-dom";
import { getContents } from "../utils/contentStore";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ContentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    const found = getContents().find(c => String(c.id) === String(id));
    setContent(found || null);

    const fetchOne = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/movies/${id}/`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const m = await res.json();

        const mapped = {
          id: m.id,
          title: m.title,
          director: m.director,
          genre: m.genre || "-",
          platform: m.platform || "-",
          status:
            m.status && typeof m.status === "string"
              ? m.status
                  .split(" ")
                  .map((w) => w[0].toUpperCase() + w.slice(1))
                  .join(" ")
              : "Unknown",
          total_episodes: m.total_episodes,
          episodes_watched: m.watched_episodes,
          is_tv: m.total_episodes && Number(m.total_episodes) > 1,
          rating: m.rating,
          review: m.review,
          image: m.image,
          created_at: m.created_at,
        };

        setContent(mapped);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch");
      } finally {
        setLoading(false);
      }
    };

    fetchOne();
  }, [id]);

  if (loading && !content) return <p>Loading...</p>;
  if (error && !content) return <p className="text-red-500">Error: {error}</p>;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Watching':
        return 'bg-blue-100 text-blue-800';
      case 'Plan to Watch':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!content) {
    if (loading) return <p>Loading...</p>;
    if (error) return <p className="text-red-500">Error: {error}</p>;
    return <div className="py-12 text-center text-gray-500">No content found</div>;
  }

  const ratingCount = Math.max(0, Math.floor(Number(content.rating) || 0));

  // --- Delete handler ---
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    setDeleteLoading(true);
    setDeleteError(null);
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/movies/${id}/delete/`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success("Deleted successfully!");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      toast.error(err.message || "Failed to delete");
      setDeleteError(err.message || "Failed to delete");
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
      <div className="relative rounded-t-2xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-pink-500 to-yellow-400 opacity-80 blur-sm"></div>
        <div className="relative z-10 p-10 text-white flex flex-col gap-3">
          <h2 className="text-4xl font-extrabold mb-1 tracking-tight drop-shadow-lg flex items-center gap-3">
            <svg className="w-9 h-9 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth="2" /><circle cx="8" cy="8" r="1.5" /><circle cx="16" cy="8" r="1.5" /><circle cx="8" cy="16" r="1.5" /><circle cx="16" cy="16" r="1.5" /></svg>
            {content.title}
          </h2>
          <div className="flex flex-wrap gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(content.status)} shadow`}>{content.status}</span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-pink-100 text-pink-800 shadow">{content.platform}</span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800 shadow">{content.genre}</span>
          </div>
          <div className="flex items-center mt-2 gap-1">
            {[...Array(ratingCount)].map((_, i) => (
              <svg key={i} className="w-6 h-6 text-amber-400 drop-shadow" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
            {ratingCount === 0 && <span className="text-gray-200 italic text-sm ml-2">No rating</span>}
          </div>
        </div>
      </div>
      <div className="bg-white p-8 rounded-b-2xl shadow-2xl flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 gap-2">
          <div className="mb-2">
            <span className="font-semibold text-gray-700">Director:</span> {content.director || <span className="italic text-gray-400">N/A</span>}
          </div>
          {content.is_tv && (
            <div className="mb-2 text-sm text-gray-600 flex items-center gap-1">
              <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 17V7a2 2 0 012-2h12a2 2 0 012 2v10" /></svg>
              Episodes: <span className="font-semibold text-purple-700 ml-1">{content.episodes_watched}/{content.total_episodes}</span>
            </div>
          )}
        </div>
        <div className="mb-2">
          <span className="font-semibold text-gray-700">Review:</span> {content.review ? <span className="text-gray-700">{content.review}</span> : <span className="italic text-gray-400">No review</span>}
        </div>
        <div className="flex flex-wrap gap-4 mt-6">
          <Link to="/" className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition font-semibold shadow">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Back
          </Link>
          <Link to={`/edit/${id}`} className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-semibold shadow">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 20h9" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 3.5a2.121 2.121 0 113 3L7 19.5 3 21l1.5-4L16.5 3.5z" /></svg>
            Update
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleteLoading}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition font-semibold shadow disabled:opacity-60"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            {deleteLoading ? "Deleting..." : "Delete"}
          </button>
        </div>
        {deleteError && <div className="text-red-500 mt-2">Error: {deleteError}</div>}
      </div>
    </div>
  );
}
