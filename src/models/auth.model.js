const pool = require("../config/db.config");

const findUserByEmailOrUsername = async (username, email) => {
  const query = "SELECT * FROM users WHERE username = ? OR email = ?";
  const [rows] = await pool.promise().query(query, [username, email]);
  return rows[0];
};

const createUser = async (username, email, password) => {
  const query =
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
  const [result] = await pool
    .promise()
    .query(query, [username, email, password]);
  return result.insertId;
};

const getProfile = async (userId) => {
  const query = "SELECT * FROM users WHERE id = ?";
  const [rows] = await pool.promise().query(query, [userId]);
  return rows[0];
};

const updateUserPhoto = async (userId, photoPath) => {
  const query = "UPDATE users SET profile_pic = ? WHERE id = ?";
  await pool.promise().query(query, [photoPath, userId]);
};

module.exports = {
  findUserByEmailOrUsername,
  createUser,
  getProfile,
  updateUserPhoto,
};
