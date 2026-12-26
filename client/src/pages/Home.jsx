
import {
  Plane,
  MapPin,
  ShieldCheck,
  Headphones,
  Compass,
  ArrowRight,
  Phone,
  MessageCircle,
  Globe,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import Reviews from "../components/Reviews";
import LocationMap from "../components/LocationMap";

const Home = () => {
  const { settings } = useSettings();

  const whatsappNumber = settings.whatsapp || "919492204411";

  const features = [
    {
      icon: ShieldCheck,
      title: "Trusted Travel Assistance",
      description:
        "Get travel guidance and support while planning your journey."
    },
    {
      icon: Compass,
      title: "Personalized Planning",
      description:
        "Explore travel options according to your interests and requirements."
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description:
        "Contact our team for booking enquiries and travel assistance."
    }
  ];

  const services = [
    {
      icon: Plane,
      title: "Tour & Travel",
      description:
        "Plan your next holiday and explore exciting travel opportunities."
    },
    {
      icon: Globe,
      title: "Travel Planning",
      description:
        "Get assistance in planning a comfortable and memorable journey."
    },
    {
      icon: MapPin,
      title: "Destination Guidance",
      description:
        "Discover destinations and get guidance for your travel plans."
    },
    {
      icon: Clock,
      title: "Travel Assistance",
      description:
        "Connect with our team for your travel-related enquiries."
    }
  ];

  return (
    <main className="overflow-hidden bg-white">

      {/* Hero Section */}
      <section className="relative flex min-h-[620px] items-center bg-slate-950">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000')"
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-200 backdrop-blur">
              <Plane size={16} />
              Explore The World With Us
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Your Journey,
              <span className="block text-blue-400">
                Our Responsibility.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              {settings.description ||
                "Discover new destinations, plan exciting holidays and enjoy memorable travel experiences with Markapur Tours and Travel Services."}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                Plan Your Journey
                <ArrowRight size={18} />
              </Link>

              <a
                href={`tel:${settings.phone}`}
                className="inline-flex items-center gap-3 rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-950"
              >
                <Phone size={18} />
                Call Us
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-5">
        <div className="grid gap-5 rounded-3xl bg-white p-6 shadow-xl md:grid-cols-3 md:p-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div key={index} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000"
            alt="Beautiful travel destination"
            className="h-[420px] w-full rounded-3xl object-cover shadow-lg"
          />

          <div className="absolute -bottom-6 -right-4 rounded-2xl bg-blue-600 p-6 text-white shadow-xl md:right-6">
            <Plane size={30} />
            <p className="mt-2 text-sm font-semibold">
              Explore More
            </p>
          </div>
        </div>

        <div>
          <p className="font-bold uppercase tracking-[3px] text-blue-600">
            About Our Agency
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
            Making Every Journey Special
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-500">
            {settings.description ||
              "MARKAPUR TOURS AND TRAVEL SERVICES helps travelers plan their journeys with convenient travel guidance and personalized assistance."}
          </p>

          <p className="mt-4 flex items-start gap-3 text-sm leading-7 text-gray-500">
            <MapPin size={20} className="mt-1 shrink-0 text-blue-600" />
            {settings.address}
          </p>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 font-bold text-blue-600 hover:gap-4"
          >
            Contact Our Team
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-[3px] text-blue-600">
              What We Offer
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Our Travel Services
            </h2>

            <p className="mt-4 text-gray-500">
              Travel assistance to help you plan your next journey.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {service.description}
                  </p>

                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
                  >
                    Enquire Now
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="font-bold uppercase tracking-[3px] text-blue-600">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Your Travel Plans Matter To Us
            </h2>

            <p className="mt-5 leading-8 text-gray-500">
              We aim to make your travel planning simple and convenient.
              Connect with our team to discuss your requirements and
              get assistance for your journey.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Personalized travel guidance",
                "Convenient enquiry and booking process",
                "Direct customer communication",
                "Travel assistance for your requirements"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <ShieldCheck className="shrink-0 text-blue-600" size={22} />
                  <span className="font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000"
            alt="Beautiful lake travel destination"
            className="h-[430px] w-full rounded-3xl object-cover shadow-lg"
          />

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 px-6 py-20 text-center text-white">
        <h2 className="text-3xl font-extrabold md:text-4xl">
          Ready To Start Your Journey?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
          Contact our team and let us help you plan your next travel experience.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="rounded-xl bg-white px-7 py-4 font-bold text-blue-600 transition hover:bg-blue-50"
          >
            Contact Us
          </Link>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white/10"
          >
            <MessageCircle size={19} />
            WhatsApp Us
          </a>
        </div>
      </section>

      {/* Reviews */}
      <Reviews />

      {/* Location */}
      {(settings.address || settings.mapLink) && (
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-6 max-w-2xl">
            <p className="font-bold uppercase tracking-[3px] text-blue-600">
              Find Us
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Visit Our Location
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              Stop by our office or use the map to plan your visit.
            </p>
          </div>

          <LocationMap address={settings.address} mapLink={settings.mapLink} />
        </section>
      )}

    </main>
  );
};

export default Home;
