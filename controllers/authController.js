import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const user = await pool.query("SELECT * FROM users WHERE email=$1", [email]);

  if (user.rows.length > 0) {
    return res.json("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await pool.query(
    "INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING *",
    [name, email, hashedPassword]
  );

  res.json(newUser.rows[0]);
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await pool.query("SELECT * FROM users WHERE email=$1", [email]);

  if (user.rows.length === 0) {
    return res.json("User not found");
  }

  const validPassword = await bcrypt.compare(
    password,
    user.rows[0].password
  );

  if (!validPassword) {
    return res.json("Invalid password");
  }

  const token = jwt.sign(
  {
    id: user.rows[0].id,
    is_admin: user.rows[0].is_admin,
  },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

  res.json({ token });
};