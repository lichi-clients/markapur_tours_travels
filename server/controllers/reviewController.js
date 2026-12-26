
import Review from "../models/Review.js";

export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json({ reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getApprovedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ status: "Approved" })
      .sort({ createdAt: -1 });

    res.status(200).json({ reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createReview = async (req, res) => {
  try {
    const { customerName, email, rating, message } = req.body;

    if (!customerName || !rating || !message) {
      return res.status(400).json({
        message: "Name, rating and message are required."
      });
    }

    const review = await Review.create({
      customerName,
      email,
      rating,
      message
    });

    res.status(201).json({
      message: "Review submitted successfully.",
      review
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Approved"].includes(status)) {
      return res.status(400).json({ message: "Invalid review status." });
    }

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!review) {
      return res.status(404).json({ message: "Review not found." });
    }

    res.status(200).json({ message: "Review updated.", review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found." });
    }

    res.status(200).json({ message: "Review deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
