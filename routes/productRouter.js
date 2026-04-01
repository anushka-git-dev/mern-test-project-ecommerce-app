import express from "express";
import { createProduct, deleteProduct, getAllProducts } from "../controllers/productController.js";

const router = express.Router();

// Create product
router.post("/", createProduct);

// Get all products
router.get("/", getAllProducts);

// Delete product
router.delete("/:productID", deleteProduct);

export default router;