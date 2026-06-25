const express = require("express");
const router = express.Router();

const db = require("../config/db");

/*
====================================
MARK ATTENDANCE
====================================
*/
router.post("/", async (req, res) => {
  try {
    const {
      employee_id,
      attendance_date,
      check_in,
      check_out,
      status,
    } = req.body;

    const sql = `
      INSERT INTO Attendance
      (
        employee_id,
        attendance_date,
        check_in,
        check_out,
        status
      )
      VALUES (?, ?, ?, ?, ?)
    `;

    await db.query(sql, [
      employee_id,
      attendance_date,
      check_in,
      check_out,
      status,
    ]);

    res.json({
      success: true,
      message: "Attendance Marked Successfully",
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({
        success: false,
        error:
          "Attendance already marked for this employee on this date",
      });
    }

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

/*
====================================
GET ALL ATTENDANCE RECORDS
====================================
*/
router.get("/", async (req, res) => {
  try {
    const sql = `
      SELECT
        Attendance.id,
        Attendance.employee_id AS employee_db_id,
        Employees.employee_id,
        Employees.name,

        DATE_FORMAT(
          Attendance.attendance_date,
          '%Y-%m-%d'
        ) AS attendance_date,

        TIME_FORMAT(
          Attendance.check_in,
          '%H:%i:%s'
        ) AS check_in,

        TIME_FORMAT(
          Attendance.check_out,
          '%H:%i:%s'
        ) AS check_out,

        Attendance.status

      FROM Attendance

      INNER JOIN Employees
      ON Attendance.employee_id = Employees.id

      ORDER BY Attendance.id DESC
    `;

    const [result] = await db.query(sql);

    res.json({
      success: true,
      attendance: result,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

/*
====================================
ATTENDANCE SUMMARY
====================================
*/
router.get("/summary", async (req, res) => {
  try {
    const sql = `
      SELECT
        status,
        COUNT(*) AS total
      FROM Attendance
      GROUP BY status
    `;

    const [result] = await db.query(sql);

    res.json({
      success: true,
      summary: result,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

/*
====================================
EMPLOYEE ATTENDANCE HISTORY
====================================
*/
router.get(
  "/employee/:employeeId",
  async (req, res) => {
    try {
      const employeeId =
        req.params.employeeId;

      const sql = `
        SELECT
          id,

          DATE_FORMAT(
            attendance_date,
            '%Y-%m-%d'
          ) AS attendance_date,

          TIME_FORMAT(
            check_in,
            '%H:%i:%s'
          ) AS check_in,

          TIME_FORMAT(
            check_out,
            '%H:%i:%s'
          ) AS check_out,

          status

        FROM Attendance

        WHERE employee_id = ?

        ORDER BY attendance_date DESC
      `;

      const [result] =
        await db.query(sql, [employeeId]);

      res.json({
        success: true,
        attendanceHistory: result,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: err.message,
      });
    }
  }
);

/*
====================================
EXPORT ATTENDANCE CSV
====================================
*/
router.get("/export/csv", async (req, res) => {
  try {
    const [records] = await db.query(`
      SELECT
        Employees.employee_id,
        Employees.name,

        DATE_FORMAT(
          Attendance.attendance_date,
          '%Y-%m-%d'
        ) AS attendance_date,

        TIME_FORMAT(
          Attendance.check_in,
          '%H:%i:%s'
        ) AS check_in,

        TIME_FORMAT(
          Attendance.check_out,
          '%H:%i:%s'
        ) AS check_out,

        Attendance.status

      FROM Attendance

      INNER JOIN Employees
      ON Attendance.employee_id =
      Employees.id

      ORDER BY
      Attendance.attendance_date DESC
    `);

    let csv =
      "Employee ID,Name,Date,Check In,Check Out,Status\n";

    records.forEach((row) => {
      csv +=
        `${row.employee_id},` +
        `${row.name},` +
        `${row.attendance_date},` +
        `${row.check_in || ""},` +
        `${row.check_out || ""},` +
        `${row.status}\n`;
    });

    res.header(
      "Content-Type",
      "text/csv"
    );

    res.attachment(
      "attendance_report.csv"
    );

    res.send(csv);
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

module.exports = router;