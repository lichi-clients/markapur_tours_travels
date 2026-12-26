
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Star,
  MessageSquare,
  Trash2,
  CheckCircle
} from "lucide-react";
import API from "../../services/api";

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/reviews");
      setReviews(response.data.reviews || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load reviews."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/reviews/${id}/status`, { status });

      setReviews((prev) =>
        prev.map((review) =>
          review._id === id ? { ...review, status } : review
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to update review."
      );
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      await API.delete(`/reviews/${id}`);
      setReviews((prev) => prev.filter((review) => review._id !== id));
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to delete review."
      );
    }
  };

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch = [
      review.customerName,
      review.email,
      review.message
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || review.status === filter;

    return matchesSearch && matchesFilter;
  });

  const pendingCount = reviews.filter(
    (review) => review.status === "Pending"
  ).length;

  const approvedCount = reviews.filter(
    (review) => review.status === "Approved"
  ).length;

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "0.0";

  const StatCard = ({ title, value, icon: Icon }) => (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </h2>
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
          <Icon size={24} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Customer Reviews
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and approve customer feedback.
          </p>
        </div>

        <button
          onClick={fetchReviews}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Reviews" value={reviews.length} icon={MessageSquare} />
        <StatCard title="Pending Reviews" value={pendingCount} icon={Star} />
        <StatCard title="Approved Reviews" value={approvedCount} icon={CheckCircle} />
        <StatCard title="Average Rating" value={`${averageRating}/5`} icon={Star} />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or review..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="All">All Reviews</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl bg-white p-10 text-center text-slate-500">
          Loading reviews...
        </div>
      ) : filteredReviews.length === 0 ? (
        <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center">
          <MessageSquare className="mx-auto text-slate-300" size={42} />
          <h3 className="mt-4 font-bold text-slate-800">
            No Reviews Found
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Customer reviews will appear here when submitted.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredReviews.map((review) => (
            <div
              key={review._id}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900">
                    {review.customerName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {review.email || "Email not provided"}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    review.status === "Approved"
                      ? "bg-green-50 text-green-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {review.status}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((number) => (
                  <Star
                    key={number}
                    size={18}
                    className={
                      number <= review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-200"
                    }
                  />
                ))}
                <span className="ml-2 text-sm font-semibold text-slate-600">
                  {review.rating}/5
                </span>
              </div>

              <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
                {review.message}
              </p>

              <p className="mt-4 text-xs text-slate-400">
                Submitted:{" "}
                {new Date(review.createdAt).toLocaleDateString("en-IN")}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {review.status === "Pending" && (
                  <button
                    onClick={() => updateStatus(review._id, "Approved")}
                    className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>
                )}

                {review.status === "Approved" && (
                  <button
                    onClick={() => updateStatus(review._id, "Pending")}
                    className="rounded-lg border border-amber-200 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50"
                  >
                    Move to Pending
                  </button>
                )}

                <button
                  onClick={() => deleteReview(review._id)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminReviews;
