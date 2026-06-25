const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "attendance_management",
});

(async () => {
  try {
    const connection = await db.getConnection();
    console.log("MySQL Connected Successfully");
    connection.release();
  } catch (error) {
    console.log("Database Connection Failed");
    console.log(error);
  }
})();

module.exports = db;