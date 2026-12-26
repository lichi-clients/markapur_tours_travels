
import { useEffect, useState } from "react";
import { Search, Users, RefreshCw, Phone, Mail, MapPin } from "lucide-react";
import API from "../../services/api";

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/bookings");
      const bookings = response.data.bookings || response.data;

      // Same email wale customers ko ek hi baar show karna
      const uniqueCustomers = Object.values(
        bookings.reduce((result, booking) => {
          const email = booking.email?.toLowerCase();

          if (!email) return result;

          if (!result[email]) {
            result[email] = {
              id: booking._id,
              name: booking.customerName,
              email: booking.email,
              phone: booking.phone,
              destination: booking.destination || "",
              packageName: booking.packageName || "",
              totalBookings: 0,
              latestBooking: booking.createdAt
            };
          }

          result[email].totalBookings += 1;

          if (
            new Date(booking.createdAt) >
            new Date(result[email].latestBooking)
          ) {
            result[email].latestBooking = booking.createdAt;
          }

          return result;
        }, {})
      );

      setCustomers(uniqueCustomers);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load customers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) =>
    [
      customer.name,
      customer.email,
      customer.phone,
      customer.destination,
      customer.packageName
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Customers
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage customers from website booking enquiries.
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Customers</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {customers.length}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Bookings</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {customers.reduce(
                  (total, customer) => total + customer.totalBookings,
                  0
                )}
              </h2>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <MapPin size={25} />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="relative">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone or destination..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold text-slate-900">
            Customer Directory
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-500">
            Loading customers...
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="p-10 text-center text-slate-500">
            No customers found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Last Interest</th>
                  <th className="px-5 py-4">Bookings</th>
                  <th className="px-5 py-4">Last Enquiry</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {customer.name}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <a
                        href={`tel:${customer.phone}`}
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600"
                      >
                        <Phone size={15} />
                        {customer.phone}
                      </a>
                      <a
                        href={`mailto:${customer.email}`}
                        className="mt-2 flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600"
                      >
                        <Mail size={15} />
                        {customer.email}
                      </a>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {customer.packageName ||
                        customer.destination ||
                        "General Enquiry"}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                        {customer.totalBookings}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {new Date(customer.latestBooking).toLocaleDateString(
                        "en-IN"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCustomers;
