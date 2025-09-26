const jwt = require("jsonwebtoken");

// Middleware kiểm tra token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // dạng: Bearer <token>

  if (!token) return res.status(401).json({ message: "Token không tồn tại" });

  jwt.verify(token, process.env.JWT_SECRET || "token-member", (err, user) => {
    if (err) return res.status(403).json({ message: "Token không hợp lệ" });
    req.user = user; // gắn thông tin user vào request
    next();
  });
};

module.exports = authenticateToken;
