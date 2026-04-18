import express from "express";
import { getProducts, addProduct } from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", authMiddleware, addProduct);


// debug purposes
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    console.error("PRODUCT ERROR:", err); // 👈 IMPORTANT
    res.status(500).json({ error: err.message });
  }
});
// 

export default router;