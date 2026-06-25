const express = require("express");
const cors = require("cors");

const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

// JWT Middleware
const verifyToken = require("./middleware/verifyToken");

const app = express();

app.use(cors());
app.use(express.json());

// =========================
// API ROUTES
// =========================

// Public Route
app.use("/api/auth", authRoutes);

// Protected Routes
app.use(
  "/api/employees",
  verifyToken,
  employeeRoutes
);

app.use(
  "/api/attendance",
  verifyToken,
  attendanceRoutes
);

app.use(
  "/api/dashboard",
  verifyToken,
  dashboardRoutes
);

// =========================
// HOME ROUTE
// =========================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Attendance Management API Running",
  });
});

// =========================
// DATABASE TEST ROUTE
// =========================
app.get("/api/test", async (req, res) => {
  try {
    const [result] = await db.query(
      "SELECT NOW() AS currentTime"
    );

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// =========================
// START SERVER
// =========================
const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});