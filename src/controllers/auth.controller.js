const {
  findUserByEmailOrUsername,
  createUser,
  getProfile,
  updateUserPhoto,
} = require("../models/auth.model");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const sendActivationEmail = require("../lib/emailService");
const pool = require("../config/db.config");

const register = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  try {
    const existingUser = await findUserByEmailOrUsername(username, email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exist" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userId = await createUser(username, email, hashedPassword);

    const activationToken = uuidv4();

    const tokenExpiration = new Date(Date.now() + 3600 * 1000);

    await pool
      .promise()
      .query(
        "UPDATE users SET token = ?, token_expiration = ?, status = 'pending' WHERE id = ?",
        [activationToken, tokenExpiration, userId]
      );

    await sendActivationEmail(email, activationToken);

    res.status(201).json({
      message:
        "Registered successfully! Please check your email to activate your account.",
      user: {
        id: userId,
        username,
        email,
        status: "pending",
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error, please try again later" });
  }
};

const login = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ message: "Please provide username/email and password" });
  }

  try {
    const user = await findUserByEmailOrUsername(username, email);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    if (user.status !== "active") {
      return res.status(403).json({
        message: "Your account is not activated. Please check your email.",
      });
    }

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error, please try again later" });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to logout" });
  }
};

const activation = async (req, res) => {
  const { token } = req.query;

  if (!token) {
    return res.status(400).json({ message: "Invalid or missing token" });
  }

  try {
    const [rows] = await pool
      .promise()
      .query("SELECT * FROM users WHERE token = ?", [token]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Invalid activation token" });
    }

    const user = rows[0];

    if (new Date() > new Date(user.token_expiration)) {
      return (
        res.status(400),
        json({
          message:
            "Activation token expired. Please request a new activation email",
        })
      );
    }

    await pool
      .promise()
      .query(
        "UPDATE users SET status = 'active', token = NULL, token_expiration = NULL WHERE id = ?",
        [user.id]
      );

    return res.status(200).json({ message: "Account activated successfully!" });
  } catch (error) {
    console.error(error);
    return res.status(500).json("Server error, please try again later");
  }
};

const profile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await getProfile(userId);
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

const uploadProfilePic = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  try {
    const userId = req.user.userId;
    const photoPath = req.file.path;

    await updateUserPhoto(userId, photoPath);

    res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      photoUrl: photoPath,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error uploading profile picture" });
  }
};

module.exports = {
  register,
  login,
  logout,
  activation,
  profile,
  uploadProfilePic,
};
