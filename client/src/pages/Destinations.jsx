
import { useEffect, useState } from "react";
import {
  MapPin,
  Search,
  ArrowRight,
  Globe,
  Eye
} from "lucide-react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/destinations");

        const activeDestinations = (
          response.data.destinations || []
        ).filter((item) => item.status === "Active");

        setDestinations(activeDestinations);
      } catch (err) {
        setError("Unable to load destinations. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const categories = [
    "All",
    ...new Set(
      destinations.map((item) => item.category).filter(Boolean)
    )
  ];

  const filteredDestinations = destinations.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.name?.toLowerCase().includes(keyword) ||
      item.location?.toLowerCase().includes(keyword) ||
      item.description?.toLowerCase().includes(keyword);

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-16">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-600">
            Explore The World With Us
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Explore Beautiful Destinations
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Discover amazing places, spiritual destinations and
            unforgettable travel experiences with Markapur Tours
            and Travel Services.
          </p>
        </div>

        {/* Search and Category */}
        <div className="mb-9 flex flex-col gap-4 md:flex-row">

          <div className="relative flex-1">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations..."
              className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-5 py-4 outline-none focus:border-blue-500"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center text-slate-500">
            Loading destinations...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {/* Destination Cards */}
        {!loading && !error && filteredDestinations.length > 0 && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {filteredDestinations.map((item) => (
              <div
                key={item._id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-slate-100">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {item.featured && (
                    <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-slate-900">
                      FEATURED
                    </span>
                  )}

                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-blue-700">
                    {item.category}
                  </span>

                </div>

                {/* Details */}
                <div className="p-6">

                  <h2 className="text-xl font-bold text-slate-900 transition group-hover:text-blue-600">
                    {item.name}
                  </h2>

                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={17} className="shrink-0 text-blue-600" />
                    {item.location}, {item.country}
                  </p>

                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">

                    <Link
                      to={`/destinations/${item._id}`}
                      className="flex items-center justify-center gap-2 rounded-xl border border-blue-600 px-3 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Eye size={16} />
                      View Details
                    </Link>

                    <Link
                      to={`/contact?destination=${encodeURIComponent(item.name)}`}
                      className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Enquire Now
                      <ArrowRight size={16} />
                    </Link>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredDestinations.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">

            <Globe size={45} className="mx-auto text-slate-400" />

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              No Destinations Found
            </h3>

            <p className="mt-2 text-slate-500">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-5 font-semibold text-blue-600 hover:underline"
            >
              Clear Filters
            </button>

          </div>
        )}

      </section>

    </div>
  );
};

export default Destinations;
