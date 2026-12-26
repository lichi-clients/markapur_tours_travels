import mongoose from "mongoose";
import { randomBytes } from "crypto";

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
      immutable: true,
      default: () =>
        `MKT-${Date.now()}-${randomBytes(3).toString("hex").toUpperCase()}`
    },

    customerName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    packageName: {
      type: String,
      default: "",
      trim: true
    },

    destination: {
      type: String,
      default: "",
      trim: true
    },

    service: {
      type: String,
      default: "",
      trim: true
    },

    travelDate: {
      type: Date,
      default: null
    },

    travelers: {
      type: Number,
      default: 1,
      min: 1
    },

    message: {
      type: String,
      default: "",
      trim: true
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;