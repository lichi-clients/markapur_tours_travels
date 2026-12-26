
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Clock,
  IndianRupee,
  Search,
  ShieldCheck,
  Headphones,
  RefreshCw
} from "lucide-react";
import API from "../services/api";

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/services");

      const data = response.data.services || [];

      setServices(
        data.filter((service) => service.status === "Active")
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load services. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const filteredServices = services.filter((service) => {
    const searchText = search.toLowerCase();

    return (
      service.name?.toLowerCase().includes(searchText) ||
      service.category?.toLowerCase().includes(searchText) ||
      service.description?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white sm:py-24">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-200">
            <BriefcaseBusiness size={16} />
            Travel Services
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Everything You Need for a
            <span className="block text-blue-400">
              Comfortable Journey
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Explore our travel services designed to make your journey
            convenient, comfortable and memorable.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700"
          >
            Enquire Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                What We Offer
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                Our Travel Services
              </h2>

              <p className="mt-3 max-w-xl text-slate-500">
                Find the right travel assistance for your next trip.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
              />
            </div>
          </div>

          {loading ? (
            <div className="py-20 text-center text-slate-500">
              Loading services...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-100 bg-red-50 px-5 py-12 text-center">
              <p className="text-red-600">{error}</p>

              <button
                onClick={fetchServices}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                <RefreshCw size={17} />
                Try Again
              </button>
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="rounded-2xl border border-slate-100 bg-slate-50 px-5 py-16 text-center">
              <BriefcaseBusiness
                size={42}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 text-xl font-bold text-slate-800">
                No Services Found
              </h3>

              <p className="mt-2 text-slate-500">
                {search
                  ? "Try searching with a different keyword."
                  : "Our services will be available here soon."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <div
                  key={service._id}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={service.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <BriefcaseBusiness
                          size={48}
                          className="text-slate-300"
                        />
                      </div>
                    )}

                    {service.featured && (
                      <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-900">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {service.category || "Travel Service"}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-slate-900">
                      {service.name}
                    </h3>

                    <p className="mt-3 min-h-16 text-sm leading-7 text-slate-500">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5">
                      {Number(service.price) > 0 && (
                        <span className="flex items-center gap-1 text-sm font-bold text-slate-800">
                          <IndianRupee size={15} />
                          {Number(service.price).toLocaleString("en-IN")}
                        </span>
                      )}

                      {service.duration && (
                        <span className="flex items-center gap-1 text-sm text-slate-500">
                          <Clock size={15} />
                          {service.duration}
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/contact?service=${encodeURIComponent(service.name)}`}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-600"
                    >
                      Enquire About Service
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Travel With Confidence
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Why Choose Our Services?
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Reliable Assistance",
                description:
                  "Travel support to help make your journey smooth."
              },
              {
                icon: Headphones,
                title: "Customer Support",
                description:
                  "Get in touch with our team for your travel enquiries."
              },
              {
                icon: BriefcaseBusiness,
                title: "Travel Convenience",
                description:
                  "Explore travel services in one convenient place."
              }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-white p-7 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Planning Your Next Journey?
          </h2>

          <p className="mt-4 leading-7 text-blue-100">
            Contact us to discuss your travel requirements and available
            services.
          </p>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
