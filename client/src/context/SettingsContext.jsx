
import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    businessName: "MARKAPUR TOURS AND TRAVEL SERVICES",
    phone: "09492204411",
    whatsapp: "919492204411",
    email: "",
    address: "GOURI SADAN, Srisailam, Andhra Pradesh 518101",
    description: "",
    mapLink: "",
    facebook: "",
    instagram: ""
  });

  const [settingsLoading, setSettingsLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      const response = await API.get("/settings");
      const data = response.data.settings || response.data;

      setSettings((previous) => ({
        ...previous,
        ...data
      }));
    } catch (error) {
      console.error("Settings fetch error:", error);
    } finally {
      setSettingsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider
      value={{ settings, settingsLoading, refreshSettings: fetchSettings }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
