
import { useEffect, useState } from "react";
import { Save, Settings, Phone, MapPin, Mail, MessageCircle, Globe } from "lucide-react";
import API from "../../services/api";

const AdminSettings = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    description: "",
    mapLink: "",
    facebook: "",
    instagram: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await API.get("/settings");

      const settings = response.data.settings || response.data;

      setFormData({
        businessName: settings.businessName || "",
        phone: settings.phone || "",
        whatsapp: settings.whatsapp || "",
        email: settings.email || "",
        address: settings.address || "",
        description: settings.description || "",
        mapLink: settings.mapLink || "",
        facebook: settings.facebook || "",
        instagram: settings.instagram || ""
      });
    } catch (err) {
      setError("Settings load nahi ho paayi.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      await API.put("/settings", formData);

      setMessage("Website settings successfully updated!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Settings update nahi ho paayi."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-gray-500">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
            <Settings size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Website Settings
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your travel agency website information.
            </p>
          </div>
        </div>
      </div>

      {message && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-gray-900">
            <Globe size={20} className="text-blue-600" />
            Business Information
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Business Name *
              </label>
              <input
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                <Phone size={14} className="mr-1 inline" />
                Phone Number *
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                <MessageCircle size={14} className="mr-1 inline" />
                WhatsApp Number
              </label>
              <input
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="919492204411"
                className={inputClass}
              />
              <p className="mt-1 text-xs text-gray-400">
                Country code ke saath, bina + sign ke.
              </p>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                <Mail size={14} className="mr-1 inline" />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="example@email.com"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                <MapPin size={14} className="mr-1 inline" />
                Business Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                className={inputClass}
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Business Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className={inputClass}
                placeholder="Describe your travel agency..."
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-gray-900">
            Location & Social Media
          </h2>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Google Maps Link
              </label>
              <input
                name="mapLink"
                value={formData.mapLink}
                onChange={handleChange}
                className={inputClass}
                placeholder="https://maps.google.com/..."
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Facebook Page URL
              </label>
              <input
                name="facebook"
                value={formData.facebook}
                onChange={handleChange}
                className={inputClass}
                placeholder="https://facebook.com/yourpage"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Instagram Profile URL
              </label>
              <input
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                className={inputClass}
                placeholder="https://instagram.com/yourprofile"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
