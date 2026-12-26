
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  Clock,
  IndianRupee,
  ArrowLeft,
  MessageCircle,
  CalendarDays,
  ShieldCheck
} from "lucide-react";
import API from "../services/api";

const PackageDetails = () => {
  const { id } = useParams();

  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/packages/${id}`);
        const packageData = response.data.package;

        if (!packageData || packageData.status !== "Active") {
          setError("This tour package is currently unavailable.");
          return;
        }

        setTour(packageData);
      } catch (err) {
        setError("Unable to load package details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-500">
        Loading package details...
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Package Not Found
        </h2>

        <p className="mt-3 text-slate-500">
          {error || "This package is not available."}
        </p>

        <Link
          to="/packages"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Browse Packages
        </Link>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in the ${tour.name} tour package. Please share more details.`
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Back Link */}
      <div className="mx-auto max-w-7xl px-5 pt-8">
        <Link
          to="/packages"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Packages
        </Link>
      </div>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-5 py-8">

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Package Image */}
          <div className="overflow-hidden rounded-3xl bg-slate-200">
            <img
              src={tour.image}
              alt={tour.name}
              className="h-[300px] w-full object-cover sm:h-[450px]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          {/* Package Information */}
          <div className="flex flex-col justify-center">

            {tour.featured && (
              <span className="mb-4 w-fit rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-700">
                FEATURED TOUR
              </span>
            )}

            <p className="font-semibold uppercase tracking-widest text-blue-600">
              {tour.category || "Tour Package"}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              {tour.name}
            </h1>

            <div className="mt-6 flex flex-wrap gap-5 text-slate-600">

              <span className="flex items-center gap-2">
                <MapPin className="text-blue-600" size={19} />
                {tour.destination}
              </span>

              <span className="flex items-center gap-2">
                <Clock className="text-blue-600" size={19} />
                {tour.duration}
              </span>

            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">

              <p className="text-sm text-slate-500">
                Starting Price
              </p>

              <p className="mt-2 flex items-center text-3xl font-extrabold text-slate-900">
                <IndianRupee size={27} />
                {Number(tour.price).toLocaleString("en-IN")}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Contact us to confirm availability and final pricing.
              </p>

            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">

              <Link
                to={`/contact?package=${encodeURIComponent(tour.name)}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
              >
                <CalendarDays size={19} />
                Enquire Now
              </Link>

              <a
                href={`https://wa.me/919492204411?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700"
              >
                <MessageCircle size={19} />
                WhatsApp
              </a>

            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck size={19} className="text-green-600" />
              Contact our team for travel assistance.
            </div>

          </div>
        </div>

        {/* Description */}
        <div className="mt-12 rounded-3xl border border-slate-100 bg-white p-7 shadow-sm sm:p-10">

          <h2 className="text-2xl font-bold text-slate-900">
            About This Tour
          </h2>

          <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600">
            {tour.description}
          </p>

        </div>

      </section>
    </div>
  );
};

export default PackageDetails;
