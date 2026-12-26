
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
  Clock,
} from "lucide-react";
import API from "../services/api";
import { useSettings } from "../context/SettingsContext";
import LocationMap from "../components/LocationMap";

const Contact = () => {
    const [services, setServices] = useState([]);
  const [searchParams] = useSearchParams();
  const { settings } = useSettings();

  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    packageName: searchParams.get("package") || "",
    destination: searchParams.get("destination") || "",
    service: searchParams.get("service") || "",
    travelDate: "",
    travelers: 1,
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const whatsappNumber = settings.whatsapp || "919492204411";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await API.post("/bookings", {
        ...formData,
        travelers: Number(formData.travelers)
      });

      setSuccess(
        "Your enquiry has been submitted successfully! We will contact you soon."
      );

      setFormData({
        customerName: "",
        email: "",
        phone: "",
        packageName: "",
        destination: "",
        service:"",
        travelDate: "",
        travelers: 1,
        message: ""
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  const fetchServices = async () => {
    try {
      const response = await API.get("/services");
      const data = response.data.services || [];

      setServices(
        data.filter((service) => service.status === "Active")
      );
    } catch (error) {
      console.error("Services fetch error:", error);
    }
  };

  fetchServices();
}, []);

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page Heading */}
      <section className="bg-slate-950 px-6 py-16 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-blue-400">
          Get In Touch
        </p>

        <h1 className="text-3xl font-extrabold md:text-5xl">
          Let's Plan Your Next Journey
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
          Have a travel plan in mind? Contact us and let us help you
          make your journey memorable.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-3">

        {/* Contact Information */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Contact Information
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Reach out to us for bookings, travel enquiries and assistance.
            </p>
          </div>

          <div className="space-y-4">

            {/* Address */}
            <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <MapPin size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Our Address
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {settings.address}
                </p>

                {settings.mapLink && (
                  <a
                    href={settings.mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-blue-600 hover:underline"
                  >
                    View on Google Maps
                  </a>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <Phone size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Phone Number
                </h3>

                <a
                  href={`tel:${settings.phone}`}
                  className="mt-2 block text-sm text-gray-500 hover:text-blue-600"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            {settings.email && (
              <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <Mail size={21} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Email Address
                  </h3>

                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-2 block break-all text-sm text-gray-500 hover:text-blue-600"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>
            )}

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-green-600 p-5 text-white shadow-sm transition hover:bg-green-700"
            >
              <MessageCircle size={30} />

              <div>
                <h3 className="font-bold">
                  Chat on WhatsApp
                </h3>

                <p className="mt-1 text-sm text-green-100">
                  Contact us directly
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-5">
              <Clock size={21} className="text-blue-600" />

              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Travel Assistance
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Contact us for your travel enquiries.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-8 lg:col-span-2">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-900">
              Send Us Your Enquiry
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fill out the form below and our team will get back to you.
            </p>
          </div>

          {success && (
            <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {success}
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Package Name
                </label>

                <input
                  type="text"
                  name="packageName"
                  value={formData.packageName}
                  onChange={handleChange}
                  placeholder="Enter package name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Destination
                </label>

                <input
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  placeholder="Where do you want to travel?"
                  className={inputClass}
                />
              </div>
<div>
  <label className="mb-2 block text-sm font-semibold text-gray-700">
    Select Service
  </label>

  <select
    name="service"
    value={formData.service}
    onChange={handleChange}
    className={inputClass}
  >
    <option value="">Select a service</option>

    {services.map((service) => (
      <option key={service._id} value={service.name}>
        {service.name}
      </option>
    ))}
  </select>
</div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Travel Date
                </label>

                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Number of Travelers *
                </label>

                <input
                  type="number"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  min="1"
                  className={inputClass}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us about your travel requirements..."
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Enquiry"}
              <Send size={18} />
            </button>

            <p className="text-center text-xs text-gray-400">
              Our team will contact you regarding your travel enquiry.
            </p>
          </form>
        </div>
      </section>

      {/* Map Section */}
      {(settings.address || settings.mapLink) && (
        <section className="mx-auto max-w-7xl px-5 pb-16">
          <div className="mb-6 max-w-2xl">
            <p className="font-bold uppercase tracking-[3px] text-blue-600">
              Find Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              Find Our Location
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              Visit our office or get directions using the map below.
            </p>
          </div>

          <LocationMap address={settings.address} mapLink={settings.mapLink} />
        </section>
      )}
    </div>
  );
};

export default Contact;
