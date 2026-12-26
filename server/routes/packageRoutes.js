
import express from "express";

import {
  getPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
} from "../controllers/packageController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getPackages);
router.get("/:id", getPackageById);

// Protected admin routes
router.post("/", authMiddleware, createPackage);
router.put("/:id", authMiddleware, updatePackage);
router.delete("/:id", authMiddleware, deletePackage);

export default router;
