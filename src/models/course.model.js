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
const getAllCourses = async (
  filter = {},
  sort = {},
  search = "",
  page = 1,
  limit = 10
) => {
  try {
    let query = "SELECT * FROM courses";
    let conditions = [];
    let values = [];

    //search
    if (search) {
      conditions.push("judul_kelas LIKE ?");
      values.push(`%${search}%`);
    }

    //filter by category
    if (filter.category) {
      conditions.push("kategori = ?");
      values.push(filter.category);
    }

    //menambah kondisi filter ke query
    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    //sort
    if (sort.column && sort.direction) {
      query += ` ORDER BY ${sort.column} ${sort.direction}`;
    }

    // pagination
    const offset = (page - 1) * limit;
    query += ` LIMIT ? OFFSET ?`;
    values.push(limit, offset);

    const [result] = await pool.promise().query(query, values);

    const countQuery = "SELECT COUNT(*) as total FROM courses";
    const [[{ total }]] = await pool.promise().query(countQuery);

    return {
      data: result,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit), // calculate total pages
    };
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
