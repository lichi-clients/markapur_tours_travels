
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  MessageCircle,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import API from "../../services/api";

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/bookings");
      const bookings = response.data.bookings || response.data;

      setInquiries(bookings);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load enquiries."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const filteredInquiries = inquiries.filter((item) => {
    const matchesSearch = [
      item.customerName,
      item.email,
      item.phone,
      item.packageName,
      item.destination,
      item.message
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/bookings/${id}/status`, { status });
      fetchInquiries();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to update status."
      );
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) {
      return;
    }

    try {
      await API.delete(`/bookings/${id}`);
      setInquiries((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to delete enquiry."
      );
    }
  };

  const openWhatsApp = (phone, name) => {
    const cleanPhone = phone.replace(/\D/g, "");
    const number = cleanPhone.length === 10
      ? `91${cleanPhone}`
      : cleanPhone;

    const message = `Hello ${name}, thank you for contacting MARKAPUR TOURS AND TRAVEL SERVICES. How can we assist you?`;

    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const counts = {
    All: inquiries.length,
    Pending: inquiries.filter((item) => item.status === "Pending").length,
    Confirmed: inquiries.filter((item) => item.status === "Confirmed").length,
    Cancelled: inquiries.filter((item) => item.status === "Cancelled").length
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inquiries</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage customer booking enquiries from your website.
          </p>
        </div>

        <button
          onClick={fetchInquiries}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Object.entries(counts).map(([label, count]) => (
          <button
            key={label}
            onClick={() => setFilter(label)}
            className={`rounded-2xl border p-5 text-left shadow-sm transition ${
              filter === label
                ? "border-blue-500 bg-blue-50"
                : "border-slate-100 bg-white hover:border-slate-300"
            }`}
          >
            <p className="text-sm text-slate-500">{label} Enquiries</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {count}
            </h2>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, phone, destination..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          <div className="rounded-2xl bg-white p-10 text-center text-slate-500">
            Loading enquiries...
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center text-slate-500">
            No enquiries found.
          </div>
        ) : (
          filteredInquiries.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.customerName}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.status === "Confirmed"
                          ? "bg-green-50 text-green-700"
                          : item.status === "Cancelled"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-500">
                    Enquiry Date:{" "}
                    {new Date(item.createdAt).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => openWhatsApp(item.phone, item.customerName)}
                    className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </button>

                  <a
                    href={`tel:${item.phone}`}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                    title="Call customer"
                  >
                    <Phone size={18} />
                  </a>
                </div>
              </div>

              <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Mail size={17} className="text-blue-600" />
                  {item.email}
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Phone size={17} className="text-blue-600" />
                  {item.phone}
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <MapPin size={17} className="text-blue-600" />
                  {item.destination || "Not specified"}
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Interested Package
                    </p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {item.packageName || "Not specified"}
                    </p>
                  </div>
<div>
  <p className="text-xs font-semibold uppercase text-slate-400">
    Interested Service
  </p>
  <p className="mt-1 font-semibold text-slate-800">
    {item.service || "Not specified"}
  </p>
</div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Travel Date / Travellers
                    </p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {item.travelDate
                        ? new Date(item.travelDate).toLocaleDateString("en-IN")
                        : "Not specified"}
                      {" / "}
                      {item.travelers || 1} traveller(s)
                    </p>
                  </div>
                </div>

                {item.message && (
                  <div className="mt-4 border-t border-slate-200 pt-3">
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Customer Message
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                      {item.message}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-500">
                    Update Status:
                  </span>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item._id, e.target.value)
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <button
                  onClick={() => deleteInquiry(item._id)}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  Delete Enquiry
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminInquiries;
