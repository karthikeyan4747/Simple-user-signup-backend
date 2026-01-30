const pool = require("../config/db");
const bcrypt = require("bcrypt");

const signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validation
    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    // 2. Check existing user
    const [existingUsers] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email.toLowerCase()]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        error: "User already exists",
      });
    }

    // 3. Hash password (ASYNC!)
    const hashed_password = await bcrypt.hash(password, 10);

    // 4. Insert user
    await pool.query(
      "INSERT INTO users (email, password_hash) VALUES (?, ?)",
      [email.toLowerCase(), hashed_password]
    );

    // 5. Response
    return res.status(201).json({
      message: "User created successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
};

module.exports = { signup };
