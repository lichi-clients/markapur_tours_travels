
import Booking from "../models/Booking.js";

// CREATE BOOKING / ENQUIRY
export const createBooking = async (req, res) => {
  try {
    const {
      customerName,
      email,
      phone,
      packageName,
      destination,
      service,
      travelDate,
      travelers,
      message
    } = req.body;

    if (!customerName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone are required."
      });
    }

    const booking = await Booking.create({
      customerName,
      email,
      phone,
      packageName,
      destination,
      service,
      travelDate: travelDate || null,
      travelers: travelers || 1,
      message
    });

    res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully!",
      bookingId: booking.bookingId,
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// TRACK BOOKING (PUBLIC CUSTOMER)
export const trackBooking = async (req, res) => {
  try {
    const { bookingId, phone } = req.body;

    if (!bookingId || !phone) {
      return res.status(400).json({
        success: false,
        message: "Booking ID and registered phone number are required."
      });
    }

    const normalizedBookingId = bookingId.trim().toUpperCase();
    const normalizedPhone = phone.replace(/\D/g, "");

    const bookings = await Booking.find({
      bookingId: normalizedBookingId
    });

    const booking = bookings.find(
      (item) => item.phone.replace(/\D/g, "") === normalizedPhone
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found. Please check your Booking ID and phone number."
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking details found successfully.",
      booking: {
        bookingId: booking.bookingId,
        customerName: booking.customerName,
        email: booking.email,
        phone: booking.phone,
        packageName: booking.packageName,
        destination: booking.destination,
        service: booking.service,
        travelDate: booking.travelDate,
        travelers: booking.travelers,
        message: booking.message,
        status: booking.status,
        createdAt: booking.createdAt,
        updatedAt: booking.updatedAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL BOOKINGS (ADMIN)
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE BOOKING STATUS (ADMIN)
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status."
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking status updated successfully.",
      booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE BOOKING (ADMIN)
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
