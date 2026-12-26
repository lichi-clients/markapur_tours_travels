
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Trash2,
  CalendarDays,
  Users,
  Phone,
  Mail
} from "lucide-react";
import API from "../../services/api";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await API.get("/bookings");
      setBookings(response.data.bookings || []);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
      alert(
        error.response?.data?.message ||
        "Unable to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/bookings/${id}/status`, { status });
      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === id
            ? { ...booking, status }
            : booking
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update booking status."
      );
    }
  };

  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/bookings/${id}`);
      setBookings((prev) =>
        prev.filter((booking) => booking._id !== id)
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to delete enquiry."
      );
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    const query = search.toLowerCase();

    const matchesSearch =
      booking.customerName?.toLowerCase().includes(query) ||
      booking.email?.toLowerCase().includes(query) ||
      booking.phone?.includes(search) ||
      booking.packageName?.toLowerCase().includes(query) ||
      booking.destination?.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" ||
      booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pending = bookings.filter(
    (b) => b.status === "Pending"
  ).length;

  const confirmed = bookings.filter(
    (b) => b.status === "Confirmed"
  ).length;

  const cancelled = bookings.filter(
    (b) => b.status === "Cancelled"
  ).length;

  const statusStyle = {
    Pending: "bg-amber-50 text-amber-700",
    Confirmed: "bg-green-50 text-green-700",
    Cancelled: "bg-red-50 text-red-700"
  };

  return (
    <div className="space-y-6">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Bookings & Enquiries
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage customer travel enquiries and booking requests.
          </p>
        </div>

        <button
          onClick={fetchBookings}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border border-slate-100 rounded-2xl p-5">
          <p className="text-sm text-slate-500">Pending</p>
          <h2 className="text-3xl font-bold text-amber-600 mt-2">
            {pending}
          </h2>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5">
          <p className="text-sm text-slate-500">Confirmed</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {confirmed}
          </h2>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5">
          <p className="text-sm text-slate-500">Cancelled</p>
          <h2 className="text-3xl font-bold text-red-600 mt-2">
            {cancelled}
          </h2>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row gap-3">

        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, phone, package..."
            className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-orange-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-slate-200 rounded-xl px-4 py-3 outline-none"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

      </div>

      {/* Booking List */}
      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">

        <div className="p-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">
            Customer Enquiries ({filteredBookings.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading enquiries...
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="p-12 text-center">
            <CalendarDays
              size={36}
              className="mx-auto text-slate-300 mb-3"
            />
            <p className="font-semibold text-slate-700">
              No enquiries found
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Customer enquiries will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="p-5 hover:bg-slate-50/70 transition"
              >

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                  <div className="flex-1 space-y-3">

                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-bold text-slate-900 text-lg">
                        {booking.customerName}
                      </h3>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          statusStyle[booking.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <Mail size={15} />
                        {booking.email}
                      </span>

                      <a
                        href={`tel:${booking.phone}`}
                        className="flex items-center gap-2 hover:text-orange-600"
                      >
                        <Phone size={15} />
                        {booking.phone}
                      </a>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 text-sm">

                      {booking.packageName && (
                        <p>
                          <span className="text-slate-400">
                            Package:{" "}
                          </span>
                          <span className="font-medium text-slate-700">
                            {booking.packageName}
                          </span>
                        </p>
                      )}

                      {booking.destination && (
                        <p>
                          <span className="text-slate-400">
                            Destination:{" "}
                          </span>
                          <span className="font-medium text-slate-700">
                            {booking.destination}
                          </span>
                        </p>
                      )}
                      {booking.service && (
  <p className="text-sm text-gray-600">
    <span className="font-semibold text-gray-800">
      Service:
    </span>{" "}
    {booking.service}
  </p>
)}

                      <p className="flex items-center gap-2 text-slate-600">
                        <CalendarDays size={15} />
                        {booking.travelDate
                          ? new Date(booking.travelDate).toLocaleDateString()
                          : "Date not specified"}
                      </p>

                      <p className="flex items-center gap-2 text-slate-600">
                        <Users size={15} />
                        {booking.travelers} Travelers
                      </p>

                    </div>

                    {booking.message && (
                      <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">
                        <span className="font-semibold text-slate-700">
                          Message:{" "}
                        </span>
                        {booking.message}
                      </div>
                    )}

                    <p className="text-xs text-slate-400">
                      Received:{" "}
                      {new Date(booking.createdAt).toLocaleString()}
                    </p>

                  </div>

                  <div className="flex flex-wrap lg:flex-col gap-2 lg:min-w-40">

                    <select
                      value={booking.status}
                      onChange={(e) =>
                        updateStatus(booking._id, e.target.value)
                      }
                      className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <a
                      href={`https://wa.me/${booking.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                        `Hello ${booking.customerName}, regarding your travel enquiry with MARKAPUR TOURS AND TRAVEL SERVICES.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-center bg-green-50 text-green-700 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-green-100"
                    >
                      WhatsApp
                    </a>

                    <button
                      onClick={() => deleteBooking(booking._id)}
                      className="flex items-center justify-center gap-2 text-red-600 bg-red-50 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-red-100"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default AdminBookings;
