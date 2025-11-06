import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
  try {
    // ✅ 1. Get the token from cookies
    const token = req.cookies.token;

    // ✅ 2. If no token, return unauthorized
    if (!token) {
      return res.status(401).json({
        message: "User not authenticated.",
        success: false,
      });
    }

    // ✅ 3. Verify token using environment variable
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

    // ✅ 4. Attach user ID to the request
    req.user = decoded.userId;

    // ✅ 5. Continue to the next middleware
    next();
  } catch (error) {
    console.error("JWT Verification Failed:", error.message);
    res.status(401).json({
      message: "Invalid or expired token.",
      success: false,
    });
  }
};

export default isAuthenticated;
