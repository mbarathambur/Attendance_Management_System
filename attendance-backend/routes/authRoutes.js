const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const db = require("../config/db");

const SECRET_KEY =
  "attendance_management_secret_key";

router.post("/login", async (req, res) => {
  try {
    const { username, password } =
      req.body;

    const [result] = await db.query(
      `
      SELECT *
      FROM Users
      WHERE username = ?
      AND password = ?
      `,
      [username, password]
    );

    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const user = result[0];

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role,
      },
      SECRET_KEY,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;