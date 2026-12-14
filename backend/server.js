require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Health API
app.use("/api", require("./src/routes/healthRoutes"));

// Routes
app.use("/api/v1/auth", require("./src/routes/authRoutes"));

const authMiddleware = require("./src/middleware/auth");

app.get("/api/v1/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Access granted",
    user: req.user
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});