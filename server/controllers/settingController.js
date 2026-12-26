
import Setting from "../models/Setting.js";

const defaultSettings = {
  businessName: "MARKAPUR TOURS AND TRAVEL SERVICES",
  phone: "09492204411",
  whatsapp: "919492204411",
  email: "",
  address: "GOURI SADAN, Srisailam, Andhra Pradesh 518101",
  description: "",
  mapLink: "",
  facebook: "",
  instagram: ""
};

export const getSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();

    if (!settings) {
      settings = await Setting.create(defaultSettings);
    }

    res.status(200).json({ settings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const allowedFields = [
      "businessName",
      "phone",
      "whatsapp",
      "email",
      "address",
      "description",
      "mapLink",
      "facebook",
      "instagram"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    let settings = await Setting.findOne();

    if (!settings) {
      settings = await Setting.create({
        ...defaultSettings,
        ...updateData
      });
    } else {
      Object.assign(settings, updateData);
      await settings.save();
    }

    res.status(200).json({
      message: "Settings updated successfully.",
      settings
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
