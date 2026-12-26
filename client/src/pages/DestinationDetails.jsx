
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  ArrowLeft,
  MessageCircle,
  Globe,
  Compass
} from "lucide-react";
import API from "../services/api";

const DestinationDetails = () => {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/destinations/${id}`);
        const data = response.data.destination;

        if (!data || data.status !== "Active") {
          setError("This destination is currently unavailable.");
          return;
        }

        setDestination(data);
      } catch (err) {
        setError("Unable to load destination details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-500">
        Loading destination details...
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Destination Not Found
        </h2>

        <p className="mt-3 text-slate-500">
          {error || "This destination is not available."}
        </p>

        <Link
          to="/destinations"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Explore Destinations
        </Link>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in visiting ${destination.name}. Please share travel details.`
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Back Link */}
      <div className="mx-auto max-w-7xl px-5 pt-8">
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Destinations
        </Link>
      </div>

      {/* Main Section */}
      <section className="mx-auto max-w-7xl px-5 py-8">

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Destination Image */}
          <div className="overflow-hidden rounded-3xl bg-slate-200">
            <img
              src={destination.image}
              alt={destination.name}
              className="h-[300px] w-full object-cover sm:h-[450px]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          {/* Destination Information */}
          <div className="flex flex-col justify-center">

            {destination.featured && (
              <span className="mb-4 w-fit rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-700">
                FEATURED DESTINATION
              </span>
            )}

            <p className="font-semibold uppercase tracking-widest text-blue-600">
              {destination.category || "Popular Destination"}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              {destination.name}
            </h1>

            <div className="mt-6 space-y-4 text-slate-600">

              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-blue-600" />
                {destination.location}
              </div>

              <div className="flex items-center gap-3">
                <Globe size={20} className="text-blue-600" />
                {destination.country || "India"}
              </div>

              <div className="flex items-center gap-3">
                <Compass size={20} className="text-blue-600" />
                {destination.category || "Travel Destination"}
              </div>

            </div>

            <p className="mt-7 leading-8 text-slate-500">
              {destination.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">

              <Link
                to={`/contact?destination=${encodeURIComponent(destination.name)}`}
                className="flex flex-1 items-center justify-center rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
              >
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

          </div>
        </div>

      </section>
    </div>
  );
};

export default DestinationDetails;
