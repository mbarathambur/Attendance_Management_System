const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Dashboard Statistics
router.get("/", async (req, res) => {
  try {
    // Total Employees
    const [totalEmployees] = await db.query(
      "SELECT COUNT(*) AS total FROM employees"
    );

    // Active Employees
    const [activeEmployees] = await db.query(
      "SELECT COUNT(*) AS total FROM employees WHERE status='Active'"
    );

    // Present Today
    const [presentToday] = await db.query(
      "SELECT COUNT(*) AS total FROM attendance WHERE status='Present' AND attendance_date = CURDATE()"
    );

    // Absent Today
    const [absentToday] = await db.query(
      "SELECT COUNT(*) AS total FROM attendance WHERE status='Absent' AND attendance_date = CURDATE()"
    );

    // Department Wise Count
    const [departmentCount] = await db.query(`
      SELECT department, COUNT(*) AS total
      FROM employees
      GROUP BY department
    `);

    res.json({
      success: true,
      totalEmployees: totalEmployees[0].total,
      activeEmployees: activeEmployees[0].total,
      presentToday: presentToday[0].total,
      absentToday: absentToday[0].total,
      departmentCount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;