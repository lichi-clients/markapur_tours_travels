
import { useEffect, useState } from "react";
import {
  Plus,
  MapPin,
  RefreshCw,
  X,
  Trash2,
  Pencil,
  Search
} from "lucide-react";

import API from "../../services/api";

const initialForm = {
  name: "",
  location: "",
  country: "India",
  image: "",
  description: "",
  category: "Popular",
  featured: false,
  status: "Active"
};

const AdminDestinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch destinations
  const fetchDestinations = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/destinations");
      setDestinations(response.data.destinations || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load destinations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // Open add form
  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Edit destination
  const handleEdit = (item) => {
    setEditingId(item._id);

    setForm({
      name: item.name || "",
      location: item.location || "",
      country: item.country || "India",
      image: item.image || "",
      description: item.description || "",
      category: item.category || "Popular",
      featured: item.featured || false,
      status: item.status || "Active"
    });

    setError("");
    setSuccess("");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add or update destination
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await API.put(`/destinations/${editingId}`, form);
        setSuccess("Destination updated successfully!");
      } else {
        await API.post("/destinations", form);
        setSuccess("Destination added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);

      await fetchDestinations();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save destination."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete destination
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this destination?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await API.delete(`/destinations/${id}`);

      setSuccess("Destination deleted successfully!");
      await fetchDestinations();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete destination."
      );
    }
  };

  // Search
  const filteredDestinations = destinations.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.name?.toLowerCase().includes(keyword) ||
      item.location?.toLowerCase().includes(keyword) ||
      item.category?.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Content Management
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Destinations
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your travel destinations.
          </p>
        </div>

        <div className="flex gap-3">

          <button
            onClick={fetchDestinations}
            className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 hover:bg-slate-100"
          >
            <RefreshCw size={18} />
            Refresh
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={19} />
            Add Destination
          </button>

        </div>
      </div>

      {/* Alerts */}
      {success && (
        <div className="mb-5 flex justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
          {success}
          <button onClick={() => setSuccess("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {error && (
        <div className="mb-5 flex justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
          {error}
          <button onClick={() => setError("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-slate-500">Total Destinations</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {destinations.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-slate-500">Active Destinations</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {destinations.filter((item) => item.status === "Active").length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-slate-500">Featured Destinations</p>
          <h2 className="mt-2 text-3xl font-bold text-amber-500">
            {destinations.filter((item) => item.featured).length}
          </h2>
        </div>

      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="mb-8 rounded-2xl border bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {editingId ? "Edit Destination" : "Add New Destination"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter destination details below.
              </p>
            </div>

            <button
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(initialForm);
              }}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={22} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Destination Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Example: Srisailam"
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Location / State *
                </label>

                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                  placeholder="Andhra Pradesh"
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Country
                </label>

                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border bg-white p-3 outline-none focus:border-blue-500"
                >
                  <option>Popular</option>
                  <option>Religious</option>
                  <option>Adventure</option>
                  <option>Hill Station</option>
                  <option>Beach</option>
                  <option>Historical</option>
                  <option>Nature</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-xl border bg-white p-3 outline-none focus:border-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Destination Image URL *
                </label>

                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  required
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              {form.image && (
                <div className="md:col-span-2">
                  <p className="mb-2 text-sm font-medium">
                    Image Preview
                  </p>

                  <img
                    src={form.image}
                    alt="Destination preview"
                    className="h-52 w-full rounded-xl object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.currentTarget.style.display = "block";
                    }}
                  />
                </div>
              )}

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Write about this destination..."
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="flex items-center gap-3 text-sm font-medium">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="h-4 w-4"
                  />
                  Mark as Featured Destination
                </label>
              </div>

            </div>

            <div className="mt-7 flex flex-wrap gap-3">

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Destination"
                    : "Save Destination"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(initialForm);
                }}
                className="rounded-xl border px-7 py-3 font-semibold text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>

            </div>

          </form>
        </div>
      )}

      {/* Search */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            All Destinations
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {filteredDestinations.length} destinations found
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search destinations..."
            className="w-full rounded-xl border bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-500"
          />
        </div>

      </div>

      {/* Destination Cards */}
      {loading ? (
        <div className="py-16 text-center text-slate-500">
          Loading destinations...
        </div>
      ) : filteredDestinations.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-white py-16 text-center">

          <MapPin size={45} className="mx-auto text-slate-400" />

          <h2 className="mt-4 text-xl font-semibold text-slate-800">
            No Destinations Found
          </h2>

          <p className="mt-2 text-slate-500">
            Add a destination or try another search.
          </p>

          {!search && (
            <button
              onClick={openAddForm}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white"
            >
              Add First Destination
            </button>
          )}

        </div>
      ) : (

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {filteredDestinations.map((item) => (

            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >

              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full object-cover"
                />

                {item.featured && (
                  <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-5">

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase text-blue-600">
                    {item.category}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      item.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {item.name}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} />
                  {item.location}, {item.country}
                </p>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-5 flex justify-end gap-2 border-t pt-4">

                  <button
                    onClick={() => handleEdit(item)}
                    title="Edit Destination"
                    className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    title="Delete Destination"
                    className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>
            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default AdminDestinations;
