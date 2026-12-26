import { ExternalLink, MapPin } from "lucide-react";

const LocationMap = ({ address, mapLink }) => {
  const searchLocation = (address || "").trim();

  if (!searchLocation && !mapLink) {
    return null;
  }

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    searchLocation || mapLink
  )}&output=embed`;
  const directionsUrl =
    mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      searchLocation
    )}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <MapPin size={21} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900">
              Our office location
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              {address || "Find us on Google Maps"}
            </p>
          </div>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Get directions
          <ExternalLink size={16} />
        </a>
      </div>
      <iframe
        title={`Map showing ${address || "our office location"}`}
        src={embedUrl}
        className="h-[300px] w-full border-0 sm:h-[390px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

export default LocationMap;
