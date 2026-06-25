const jwt = require("jsonwebtoken");

const SECRET_KEY =
  "attendance_management_secret_key";

const verifyToken = (
  req,
  res,
  next
) => {
  console.log(
    "Authorization Header:",
    req.headers.authorization
  );

  const token =
    req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access Denied",
    });
  }

  try {
    const verified = jwt.verify(
      token,
      SECRET_KEY
    );

    console.log("Verified User:", verified);

    req.user = verified;

    next();
  } catch (error) {
    console.log("JWT ERROR:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }
};

module.exports = verifyToken;