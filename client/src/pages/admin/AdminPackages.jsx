
import { useEffect, useState } from "react";
import {
  Plus,
  Package,
  RefreshCw,
  X,
  Trash2,
  Pencil,
  Search,
  MapPin,
  Clock,
  IndianRupee
} from "lucide-react";

import API from "../../services/api";

const initialForm = {
  name: "",
  destination: "",
  duration: "",
  price: "",
  category: "Popular",
  image: "",
  description: "",
  featured: false,
  status: "Active"
};

function AdminPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [form, setForm] = useState(initialForm);

  // Fetch packages
  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/packages");
      setPackages(response.data.packages || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load packages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  // Handle input changes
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Edit package
  const handleEdit = (item) => {
    setEditingId(item._id);

    setForm({
      name: item.name || "",
      destination: item.destination || "",
      duration: item.duration || "",
      price: item.price ?? "",
      category: item.category || "Popular",
      image: item.image || "",
      description: item.description || "",
      featured: item.featured || false,
      status: item.status || "Active"
    });

    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add or update package
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...form,
        price: Number(form.price)
      };

      if (editingId) {
        await API.put(`/packages/${editingId}`, payload);
        setSuccess("Package updated successfully!");
      } else {
        await API.post("/packages", payload);
        setSuccess("Package added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);

      await fetchPackages();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save package."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete package
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this package?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await API.delete(`/packages/${id}`);

      setSuccess("Package deleted successfully!");
      await fetchPackages();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete package."
      );
    }
  };

  // Search packages
  const filteredPackages = packages.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.name?.toLowerCase().includes(keyword) ||
      item.destination?.toLowerCase().includes(keyword) ||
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
            Tour Packages
          </h1>

          <p className="mt-2 text-slate-500">
            Create and manage your travel packages.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={fetchPackages}
            className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw size={18} />
            Refresh
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={19} />
            Add Package
          </button>

        </div>
      </div>

      {/* Alerts */}
      {success && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
          {success}
          <button onClick={() => setSuccess("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
          {error}
          <button onClick={() => setError("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                Total Packages
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {packages.length}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Package size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-slate-500">
            Active Packages
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {packages.filter((item) => item.status === "Active").length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-slate-500">
            Featured Packages
          </p>

          <h2 className="mt-2 text-3xl font-bold text-amber-500">
            {packages.filter((item) => item.featured).length}
          </h2>
        </div>

      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="mb-8 rounded-2xl border bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {editingId ? "Edit Tour Package" : "Add New Tour Package"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Fill in the package information below.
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

              {/* Package Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Package Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Example: Srisailam Temple Tour"
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Destination */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Destination *
                </label>

                <input
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  required
                  placeholder="Example: Srisailam"
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Duration */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Duration *
                </label>

                <input
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  required
                  placeholder="2 Days / 1 Night"
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Price */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Price (₹) *
                </label>

                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="1"
                  required
                  placeholder="4999"
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border bg-white p-3 outline-none focus:border-blue-500"
                >
                  <option>Popular</option>
                  <option>Family Tour</option>
                  <option>Pilgrimage</option>
                  <option>Adventure</option>
                  <option>Weekend Tour</option>
                  <option>Holiday Package</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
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

              {/* Image */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Package Image URL *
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

              {/* Image Preview */}
              {form.image && (
                <div className="md:col-span-2">
                  <p className="mb-2 text-sm font-medium text-slate-700">
                    Image Preview
                  </p>

                  <img
                    src={form.image}
                    alt="Package preview"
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

              {/* Description */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Package Description *
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe the tour, attractions and facilities..."
                  className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
                />
              </div>

              {/* Featured */}
              <div className="md:col-span-2">
                <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="h-4 w-4"
                  />
                  Mark as Featured Package
                </label>
              </div>

            </div>

            {/* Form Actions */}
            <div className="mt-7 flex flex-wrap gap-3">

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Package"
                    : "Save Package"}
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

      {/* Package List Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            All Packages
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {filteredPackages.length} packages found
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search packages..."
            className="w-full rounded-xl border bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-500"
          />
        </div>

      </div>

      {/* Package Cards */}
      {loading ? (
        <div className="py-16 text-center text-slate-500">
          Loading packages...
        </div>
      ) : filteredPackages.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-white py-16 text-center">

          <Package size={45} className="mx-auto text-slate-400" />

          <h2 className="mt-4 text-xl font-semibold text-slate-800">
            No Packages Found
          </h2>

          <p className="mt-2 text-slate-500">
            Add a new package or try another search.
          </p>

          {!search && (
            <button
              onClick={openAddForm}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white"
            >
              Add First Package
            </button>
          )}

        </div>
      ) : (

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {filteredPackages.map((item) => (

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
                  <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900">
                    Featured
                  </span>
                )}

              </div>

              <div className="p-5">

                <div className="flex items-center justify-between gap-2">

                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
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

                <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">

                  <span className="flex items-center gap-1">
                    <MapPin size={15} />
                    {item.destination}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={15} />
                    {item.duration}
                  </span>

                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t pt-4">

                  <div className="flex items-center gap-1 text-xl font-bold text-slate-900">
                    <IndianRupee size={19} />
                    {Number(item.price).toLocaleString("en-IN")}
                  </div>

                  <div className="flex gap-2">

                    <button
                      onClick={() => handleEdit(item)}
                      title="Edit Package"
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(item._id)}
                      title="Delete Package"
                      className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default AdminPackages;
