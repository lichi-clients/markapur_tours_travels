
import express from "express";

import {
  createBooking,
  getBookings,
  updateBookingStatus,
  deleteBooking,
  trackBooking
} from "../controllers/bookingController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route - Customer enquiry submit
router.post("/", createBooking);

// Public route - Customer track booking
router.post("/track", trackBooking);

// Admin protected routes
router.get("/", authMiddleware, getBookings);

router.patch("/:id/status", authMiddleware, updateBookingStatus);

router.delete("/:id", authMiddleware, deleteBooking);

export default router;
