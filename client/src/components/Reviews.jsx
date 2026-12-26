
import { useEffect, useState } from "react";
import { Star, MessageSquare, Send } from "lucide-react";
import API from "../services/api";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    rating: 5,
    message: ""
  });

  const fetchReviews = async () => {
    try {
      const response = await API.get("/reviews/approved");
      setReviews(response.data.reviews || []);
    } catch (err) {
      console.error("Reviews loading failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");
      setError("");

      await API.post("/reviews", {
        ...form,
        rating: Number(form.rating)
      });

      setMessage(
        "Thank you! Your review has been submitted and is awaiting admin approval."
      );

      setForm({
        customerName: "",
        email: "",
        rating: 5,
        message: ""
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to submit your review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-widest text-blue-600">
            Customer Feedback
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Share Your Travel Experience
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Your feedback helps us improve our travel services.
            Share your experience with us.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Approved Reviews */}
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-900">
              <MessageSquare className="text-blue-600" />
              Customer Reviews
            </h3>

            {loading ? (
              <p className="text-slate-500">Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <MessageSquare
                  size={36}
                  className="mx-auto text-slate-300"
                />
                <p className="mt-3 font-semibold text-slate-700">
                  Be the first to share your experience!
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Approved customer reviews will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-bold text-slate-900">
                        {review.customerName}
                      </h4>

                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((number) => (
                          <Star
                            key={number}
                            size={15}
                            className={
                              number <= review.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-200"
                            }
                          />
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 leading-7 text-slate-600">
                      {review.message}
                    </p>

                    <p className="mt-4 text-xs text-slate-400">
                      {new Date(review.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Review Form */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-bold text-slate-900">
              Write a Review
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Tell us how your experience was.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-700">
                  Your Rating *
                </label>

                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((number) => (
                    <button
                      key={number}
                      type="button"
                      onClick={() =>
                        setForm({ ...form, rating: number })
                      }
                      aria-label={`Rate ${number} out of 5`}
                    >
                      <Star
                        size={30}
                        className={
                          number <= form.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-slate-500">
                    {form.rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Your Experience *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Write your experience..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              {message && (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  {message}
                </p>
              )}

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={18} />
                {submitting ? "Submitting..." : "Submit Review"}
              </button>

              <p className="text-center text-xs text-slate-400">
                Your review will appear publicly after admin approval.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
