import express from "express";

import {
  getProducts,
  createProduct,
} from "../controllers/productController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Anyone can view active products
router.get("/", getProducts);

// Only logged-in Admins can create products
router.post("/", protect, adminOnly, createProduct);

export default router;