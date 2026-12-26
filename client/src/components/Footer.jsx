
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Plane,
  ArrowUpRight,
  MessageCircle,
  Mail
} from "lucide-react";
import { useSettings } from "../context/SettingsContext";

const Footer = () => {
  const { settings } = useSettings();

  const whatsappNumber = settings.whatsapp || "919492204411";

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Packages", path: "/packages" },
    { name: "Destinations", path: "/destinations" },
    { name: "Contact Us", path: "/contact" },
    {
  name: "Services",
  path: "/services"
},
  ];

  const services = [
    "Tour Packages",
    "Travel Planning",
    "Destination Guidance",
    "Travel Assistance"
  ];

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">

        {/* Business Information */}
        <div>
          <Link to="/" className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-3">
              <Plane size={25} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold">
                MARKAPUR
              </h2>
              <p className="text-[10px] font-semibold tracking-[2px] text-blue-400">
                TOURS & TRAVEL
              </p>
            </div>
          </Link>

          <p className="mb-6 text-sm leading-7 text-slate-400">
            {settings.description ||
              "Discover amazing destinations and plan memorable journeys with Markapur Tours and Travel Services."}
          </p>

          <div className="flex gap-3">
            {settings.facebook && (
              <a
                href={settings.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 font-bold transition hover:bg-blue-600"
              >
                f
              </a>
            )}

            {settings.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-xs font-bold transition hover:bg-pink-600"
              >
                IG
              </a>
            )}

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-green-600"
            >
              <MessageCircle size={19} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Quick Links
          </h3>

          <ul className="space-y-4">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-blue-400"
                >
                  <ArrowUpRight size={15} />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Our Services
          </h3>

          <ul className="space-y-4">
            {services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-2 text-sm text-slate-400"
              >
                <ArrowUpRight size={15} className="text-blue-400" />
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-6 text-lg font-bold">
            Contact Information
          </h3>

          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <MapPin
                size={19}
                className="mt-1 shrink-0 text-blue-400"
              />
              <p className="text-sm leading-6 text-slate-400">
                {settings.address}
              </p>
            </div>

            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-blue-400"
            >
              <Phone size={18} className="text-blue-400" />
              {settings.phone}
            </a>

            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 break-all text-sm text-slate-400 transition hover:text-blue-400"
              >
                <Mail size={18} className="shrink-0 text-blue-400" />
                {settings.email}
              </a>
            )}

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-xs text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.businessName}.
            All Rights Reserved.
          </p>

          <p>
            Designed for better travel experiences.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
