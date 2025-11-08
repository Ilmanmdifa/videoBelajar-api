const pool = require(`../config/db.config`);

const createCourse = async (courseData) => {
  const { judul_kelas, keterangan_kelas, nama_mentor, harga_kelas } =
    courseData;
  const query =
    "INSERT INTO courses(judul_kelas, keterangan_kelas, nama_mentor, harga_kelas) VALUES (?, ?, ?, ?)";

  try {
    const [result] = await pool
      .promise()
      .query(query, [judul_kelas, keterangan_kelas, nama_mentor, harga_kelas]);
    return result;
  } catch (error) {
    throw new Error("Error creating course: " + error.message);
  }
};
const getAllCourses = async () => {
  try {
    const [result] = await pool.promise().query("SELECT * FROM courses");
    return result;
  } catch (error) {
    throw new Error("Error retrieving courses: " + error.message);
  }
};
const getCourse = async (id) => {
  const query = "SELECT * FROM courses WHERE id = ?";
  try {
    const [rows] = await pool.promise().query(query, [id]);

    if (rows.length === 0) {
      throw new Error(`Course with id ${id} not found.`);
    }

    return rows[0];
  } catch (error) {
    throw new Error("Error fetching course: " + error.message);
  }
};
const updateCourse = async (id, updatedData) => {
  const { judul_kelas, keterangan_kelas, nama_mentor, harga_kelas } =
    updatedData;
  const query =
    "UPDATE courses SET judul_kelas = ?, keterangan_kelas = ?, nama_mentor = ?, harga_kelas = ? WHERE id = ?";
  try {
    const [rows] = await pool
      .promise()
      .query(query, [
        judul_kelas,
        keterangan_kelas,
        nama_mentor,
        harga_kelas,
        id,
      ]);
    if (rows.affectedRows === 0) {
      return null;
    }

    return { id, judul_kelas, keterangan_kelas, nama_mentor, harga_kelas };
  } catch (error) {
    throw new Error("Error updating course: " + error.message);
  }
};
const deleteCourse = async (id) => {
  const query = "DELETE FROM courses WHERE id = ?";

  try {
    const [result] = await pool.promise().query(query, [id]);

    if (result.affectedRows === 0) {
      return null;
    }

    return true;
  } catch (error) {
    throw new Error("Error deleting course: " + error.message);
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourse,
  updateCourse,
  deleteCourse,
};
