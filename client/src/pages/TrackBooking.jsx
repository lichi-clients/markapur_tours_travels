
import { useState } from "react";
import {
  Search,
  CalendarDays,
  MapPin,
  Users,
  Phone,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import API from "../services/api";

const TrackBooking = () => {
  const [bookingId, setBookingId] = useState("");
  const [phone, setPhone] = useState("");
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setBooking(null);

    try {
      const response = await API.post("/bookings/track", {
        bookingId,
        phone
      });

      setBooking(response.data.booking);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to find your booking. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Confirmed") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Cancelled") {
      return "bg-red-100 text-red-700";
    }

    return "bg-amber-100 text-amber-700";
  };

  const getStatusIcon = (status) => {
    if (status === "Confirmed") return <CheckCircle size={20} />;
    if (status === "Cancelled") return <XCircle size={20} />;
    return <Clock size={20} />;
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page Header */}
      <section className="bg-slate-950 px-4 py-16 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-400">
          Markapur Tours & Travel Services
        </p>

        <h1 className="text-3xl font-bold md:text-5xl">
          Track Your Booking
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Enter your Booking ID and registered mobile number
          to check your booking details and latest status.
        </p>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12">

        {/* Search Form */}
        <div className="rounded-2xl bg-white p-6 shadow-lg md:p-8">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
              <Search size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Find Your Booking
              </h2>
              <p className="text-sm text-slate-500">
                Enter your booking information below.
              </p>
            </div>
          </div>

          <form onSubmit={handleTrack} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Booking ID
              </label>

              <input
                type="text"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                placeholder="Example: MKT-..."
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Registered Mobile Number
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your mobile number"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={19} className="shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Search size={19} />
              {loading ? "Checking..." : "Track My Booking"}
            </button>

          </form>
        </div>

        {/* Booking Result */}
        {booking && (
          <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-lg">

            <div className="border-b border-slate-100 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">
                    Booking Reference
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    {booking.bookingId}
                  </h2>
                </div>

                <div className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${getStatusStyle(booking.status)}`}>
                  {getStatusIcon(booking.status)}
                  {booking.status}
                </div>
              </div>
            </div>

            <div className="p-6">
              <h3 className="mb-5 text-lg font-bold text-slate-900">
                Booking Details
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                <Detail label="Customer Name" value={booking.customerName} />

                <Detail label="Email Address" value={booking.email} />

                <Detail label="Phone Number" value={booking.phone} icon={<Phone size={17} />} />

                <Detail label="Package" value={booking.packageName || "Not specified"} icon={<Package size={17} />} />

                <Detail label="Service" value={booking.service || "Not specified"} />

                <Detail label="Destination" value={booking.destination || "Not specified"} icon={<MapPin size={17} />} />

                <Detail
                  label="Travel Date"
                  value={booking.travelDate ? new Date(booking.travelDate).toLocaleDateString("en-IN") : "Not specified"}
                  icon={<CalendarDays size={17} />}
                />

                <Detail label="Travellers" value={booking.travelers} icon={<Users size={17} />} />

              </div>

              {booking.message && (
                <div className="mt-6 rounded-xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-700">
                    Additional Message
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    {booking.message}
                  </p>
                </div>
              )}

              <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                <strong>Booking Status:</strong> Your enquiry is currently
                {` ${booking.status.toLowerCase()}. `}
                {booking.status === "Pending"
                  ? "Our team will review your enquiry and update the status."
                  : booking.status === "Confirmed"
                  ? "Your booking has been confirmed."
                  : "This booking has been cancelled. Please contact our team for assistance."}
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

const Detail = ({ label, value, icon }) => (
  <div className="flex items-start gap-3">
    {icon && (
      <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
        {icon}
      </div>
    )}

    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 break-words font-semibold text-slate-800">
        {value}
      </p>
    </div>
  </div>
);

export default TrackBooking;
