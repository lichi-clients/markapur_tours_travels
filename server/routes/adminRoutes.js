
import express from "express";

import {
  loginAdmin,
  getAdminProfile
} from "../controllers/adminController.js";

import protectAdmin from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin Login
router.post("/login", loginAdmin);

// Logged-in Admin Profile
router.get("/profile", protectAdmin, getAdminProfile);

export default router;
