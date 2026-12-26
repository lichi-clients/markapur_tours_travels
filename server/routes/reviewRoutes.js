
import express from "express";

import {
  getReviews,
  getApprovedReviews,
  createReview,
  updateReviewStatus,
  deleteReview
} from "../controllers/reviewController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getReviews);
router.get("/approved", getApprovedReviews);
router.post("/", createReview);
router.patch("/:id/status", authMiddleware, updateReviewStatus);
router.delete("/:id", authMiddleware, deleteReview);

export default router;
