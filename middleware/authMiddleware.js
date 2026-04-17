import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const token = req.header("token");

  if (!token) return res.status(403).json("No token");

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    // 🔥 CHECK ADMIN
    if (!verified.is_admin) {
      return res.status(403).json("Not admin");
    }

    req.user = verified;
    next();
  } catch {
    res.status(403).json("Invalid token");
  }
};

export default authMiddleware;