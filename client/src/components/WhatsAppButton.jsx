
import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";

const WhatsAppButton = () => {
  const { settings } = useSettings();
  const location = useLocation();

  // Hide WhatsApp button on admin pages
  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  const whatsappNumber = settings.whatsapp || "919492204411";

  const message =
    "Hello, I want to know more about your travel services.";

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-green-600"
    >
      <MessageCircle size={29} />
    </a>
  );
};

export default WhatsAppButton;
