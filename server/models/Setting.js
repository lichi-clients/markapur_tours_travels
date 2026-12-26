
import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      default: "MARKAPUR TOURS AND TRAVEL SERVICES"
    },
    phone: {
      type: String,
      default: "09492204411"
    },
    whatsapp: {
      type: String,
      default: "919492204411"
    },
    email: {
      type: String,
      default: ""
    },
    address: {
      type: String,
      default: "GOURI SADAN, Srisailam, Andhra Pradesh 518101"
    },
    description: {
      type: String,
      default: ""
    },
    mapLink: {
      type: String,
      default: ""
    },
    facebook: {
      type: String,
      default: ""
    },
    instagram: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

const Setting = mongoose.model("Setting", settingSchema);

export default Setting;
