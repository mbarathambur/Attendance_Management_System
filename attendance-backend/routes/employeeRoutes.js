const express = require("express");
const router = express.Router();

const db = require("../config/db");

const verifyToken =
  require("../middleware/authMiddleware");

  const isAdmin =
  require("../middleware/isAdmin");
  
/*
====================================
CREATE EMPLOYEE
====================================
*/
router.post(
  "/",
  verifyToken,
  isAdmin,
  async (req, res) => {
    try {
      const {
        employee_id,
        name,
        email,
        mobile,
        department,
        designation,
        status,
      } = req.body;

      const sql = `
        INSERT INTO Employees
        (
          employee_id,
          name,
          email,
          mobile,
          department,
          designation,
          status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;

      await db.query(sql, [
        employee_id,
        name,
        email,
        mobile,
        department,
        designation,
        status,
      ]);

      res.json({
        success: true,
        message:
          "Employee Added Successfully",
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
GET ALL EMPLOYEES
====================================
*/
router.get(
  "/",
  verifyToken,
  async (req, res) => {
    try {
      const [employees] =
        await db.query(`
          SELECT *
          FROM Employees
          ORDER BY id DESC
        `);

      res.json({
        success: true,
        employees,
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
GET EMPLOYEE BY ID
====================================
*/
router.get(
  "/:id",
  verifyToken,
  async (req, res) => {
    try {
      const [result] =
        await db.query(
          `
          SELECT *
          FROM Employees
          WHERE id = ?
        `,
          [req.params.id]
        );

      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message:
            "Employee Not Found",
        });
      }

      res.json({
        success: true,
        employee: result[0],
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
UPDATE EMPLOYEE
====================================
*/
router.put(
  "/:id",
  verifyToken,
  isAdmin,
  async (req, res) => {
    try {
      const {
        employee_id,
        name,
        email,
        mobile,
        department,
        designation,
        status,
      } = req.body;

      await db.query(
        `
        UPDATE Employees
        SET
          employee_id=?,
          name=?,
          email=?,
          mobile=?,
          department=?,
          designation=?,
          status=?
        WHERE id=?
      `,
        [
          employee_id,
          name,
          email,
          mobile,
          department,
          designation,
          status,
          req.params.id,
        ]
      );

      res.json({
        success: true,
        message:
          "Employee Updated Successfully",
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
DELETE EMPLOYEE
====================================
*/
router.delete(
  "/:id",
  verifyToken,
  isAdmin,
  async (req, res) => {
    try {
      await db.query(
        `
        DELETE FROM Employees
        WHERE id = ?
      `,
        [req.params.id]
      );

      res.json({
        success: true,
        message:
          "Employee Deleted Successfully",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: err.message,
      });
    }
  }
);

module.exports = router;