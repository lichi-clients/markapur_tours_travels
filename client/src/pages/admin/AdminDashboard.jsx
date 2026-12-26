
import { useEffect, useState } from "react";
import {
  Package,
  MapPin,
  CalendarCheck,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  ArrowUpRight
} from "lucide-react";
import { Link } from "react-router-dom";
import API from "../../services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    packages: 0,
    destinations: 0,
    bookings: 0,
    pending: 0,
    confirmed: 0,
    cancelled: 0
  });

  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [packagesRes, destinationsRes, bookingsRes] =
        await Promise.all([
          API.get("/packages"),
          API.get("/destinations"),
          API.get("/bookings")
        ]);

      const packages = packagesRes.data.packages || [];
      const destinations = destinationsRes.data.destinations || [];
      const bookings = bookingsRes.data.bookings || [];

      setStats({
        packages: packages.length,
        destinations: destinations.length,
        bookings: bookings.length,
        pending: bookings.filter(
          (item) => item.status === "Pending"
        ).length,
        confirmed: bookings.filter(
          (item) => item.status === "Confirmed"
        ).length,
        cancelled: bookings.filter(
          (item) => item.status === "Cancelled"
        ).length
      });

      setRecentBookings(bookings.slice(0, 5));
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: "Total Packages",
      value: stats.packages,
      icon: Package,
      color: "bg-blue-50 text-blue-600",
      link: "/admin/packages"
    },
    {
      title: "Destinations",
      value: stats.destinations,
      icon: MapPin,
      color: "bg-purple-50 text-purple-600",
      link: "/admin/destinations"
    },
    {
      title: "Total Enquiries",
      value: stats.bookings,
      icon: CalendarCheck,
      color: "bg-orange-50 text-orange-600",
      link: "/admin/bookings"
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
      link: "/admin/bookings"
    },
    {
      title: "Confirmed",
      value: stats.confirmed,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
      link: "/admin/bookings"
    },
    {
      title: "Cancelled",
      value: stats.cancelled,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
      link: "/admin/bookings"
    }
  ];

  return (
    <div className="space-y-7">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-orange-600">
            MARKAPUR TOURS AND TRAVEL SERVICES
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Monitor your travel business activities.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw size={16} />
          Refresh Data
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center text-slate-500">
          Loading dashboard...
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {statCards.map((card) => {
              const Icon = card.icon;

              return (
                <Link
                  to={card.link}
                  key={card.title}
                  className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition group"
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl ${card.color}`}>
                      <Icon size={22} />
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-slate-300 group-hover:text-orange-500"
                    />
                  </div>

                  <p className="text-sm text-slate-500 mt-5">
                    {card.title}
                  </p>

                  <h2 className="text-3xl font-bold text-slate-900 mt-1">
                    {card.value}
                  </h2>
                </Link>
              );
            })}
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">

            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-lg text-slate-900">
                  Recent Enquiries
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Latest customer booking requests
                </p>
              </div>

              <Link
                to="/admin/bookings"
                className="text-sm text-orange-600 font-semibold hover:underline"
              >
                View All
              </Link>
            </div>

            {recentBookings.length === 0 ? (
              <div className="p-10 text-center text-slate-500">
                No enquiries received yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                    <tr>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Destination</th>
                      <th className="px-5 py-4">Travel Date</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {recentBookings.map((booking) => (
                      <tr key={booking._id}>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-sm text-slate-800">
                            {booking.customerName}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {booking.phone}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {booking.destination ||
                            booking.packageName ||
                            "Not specified"}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {booking.travelDate
                            ? new Date(
                                booking.travelDate
                              ).toLocaleDateString()
                            : "Not specified"}
                        </td>

                        <td className="px-5 py-4">
                          <span className="text-xs font-semibold">
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </>
      )}

    </div>
  );
};

export default AdminDashboard;
