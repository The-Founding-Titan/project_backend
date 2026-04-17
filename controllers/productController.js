import pool from "../config/db.js";

export const getProducts = async (req, res) => {
  const products = await pool.query("SELECT * FROM products");
  res.json(products.rows);
};

export const addProduct = async (req, res) => {
  const { name, category, price, image } = req.body;

  const newProduct = await pool.query(
    "INSERT INTO products (name,category,price,image) VALUES ($1,$2,$3,$4) RETURNING *",
    [name, category, price, image]
  );

  res.json(newProduct.rows[0]);
};