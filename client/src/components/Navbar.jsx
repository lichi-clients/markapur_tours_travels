
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Plane,
  Phone,
  MapPin,
  ArrowRight
} from "lucide-react";
import { useSettings } from "../context/SettingsContext";
import logo from "../assets/logo.png";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings } = useSettings();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Packages", path: "/packages" },
    { name: "Destinations", path: "/destinations" },
    { name: "Services", path: "/services" },
    { name: "Track Booking", path: "/track-booking" },
    { name: "Contact", path: "/contact" }
  ];

  const linkClass = ({ isActive }) =>
    `relative py-2 text-sm font-semibold transition after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-blue-600 after:transition-all ${
      isActive
        ? "text-blue-700 after:w-full"
        : "text-slate-600 after:w-0 hover:text-blue-700 hover:after:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Top Contact Bar */}
      <div className="hidden bg-slate-950 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-6">
            <span className="flex min-w-0 max-w-[48vw] items-center gap-2">
              <MapPin size={14} className="text-blue-400" />
              <span className="truncate">{settings.address}</span>
            </span>

            {settings.email && (
              <span className="truncate">{settings.email}</span>
            )}
          </div>

          <a
            href={`tel:${settings.phone}`}
            className="flex items-center gap-2 transition hover:text-blue-300"
          >
            <Phone size={14} />
            {settings.phone}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-6">

       <Link to="/" className="flex items-center gap-2">
  <img
    src={logo}
    alt="Markapur Tours & Travel"
    className="h-12 w-12 object-contain"
  />
  <div>
    <h1 className="text-lg font-bold">
      MARKAPUR
    </h1>
    <p className="text-xs font-semibold tracking-wider">
      TOURS & TRAVEL
    </p>
  </div>
</Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href={`https://wa.me/${settings.whatsapp || "919492204411"}`}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-700 xl:flex"
        >
          Plan Your Trip
          <ArrowRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-slate-800 hover:bg-gray-100 xl:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg xl:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={linkClass}
              >
                {link.name}
              </NavLink>
            ))}

            <a
              href={`https://wa.me/${settings.whatsapp || "919492204411"}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"
            >
              Plan Your Trip
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
