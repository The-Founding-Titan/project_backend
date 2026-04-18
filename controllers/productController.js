import pool from "../config/db.js";

export const getProducts = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    console.error("PRODUCT ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

export const addProduct = async (req, res) => {
  const { name, category, price, image } = req.body;

  const newProduct = await pool.query(
    "INSERT INTO products (name,category,price,image) VALUES ($1,$2,$3,$4) RETURNING *",
    [name, category, price, image]
  );

  res.json(newProduct.rows[0]);
};