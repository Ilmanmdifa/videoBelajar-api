const courseModel = require("../models/course.model");

const createCourse = async (req, res) => {
  try {
    const { judul_kelas, keterangan_kelas, nama_mentor, harga_kelas } =
      req.body;

    if (!judul_kelas || !keterangan_kelas || !nama_mentor || !harga_kelas) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all fields" });
    }

    const result = await courseModel.createCourse({
      judul_kelas,
      keterangan_kelas,
      nama_mentor,
      harga_kelas,
    });
    res.status(201).json({
      success: true,
      message: "User created successfully",
      userId: result.insertId,
    });
  } catch (error) {
    console.log("Error creating course: ", error);
    res.status(500).json({ message: "Failed to create course: " + error });
  }
};

const getAllCourses = async (req, res) => {
  try {
    const filters = {
      category: req.query.category,
    };

    const search = req.query.search || "";

    const sort = {
      column: req.query.sortColumn || "judul_kelas",
      direction: req.query.sortDirection || "ASC",
    };

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const courses = await courseModel.getAllCourses(
      filters,
      sort,
      search,
      page,
      limit
    );
    return res.status(200).json({
      data: courses.data,
      pagination: {
        total: courses.total,
        totalPages: courses.totalPages,
        currentPage: courses.page,
        limit: courses.limit,
      },
    });
  } catch (error) {
    console.error("Error in fetching courses: ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Failed to retrieve courses" });
  }
};

const getCourse = async (req, res) => {
  const { id } = req.params;

  try {
    const course = await courseModel.getCourse(id);

    if (!course) {
      return res
        .status(404)
        .json({ success: false, message: `Course with id ${id} not found.` });
    }
    res.status(200).json({ success: true, course });
  } catch (error) {
    console.error("Error fetching course: ", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to retrieve course" });
  }
};

const updateCourse = async (req, res) => {
  const { id } = req.params;
  const { judul_kelas, keterangan_kelas, nama_mentor, harga_kelas } = req.body;

  if (!judul_kelas || !keterangan_kelas || !nama_mentor || !harga_kelas) {
    return res
      .status(400)
      .json({ success: false, message: "Please fill all fields" });
  }

  try {
    const currentDataCourse = await courseModel.getCourse(id);

    if (!currentDataCourse) {
      return res.status(404).json({
        success: false,
        message: `Course with id ${id} not found.`,
      });
    }

    const updatedCourse = await courseModel.updateCourse(id, {
      judul_kelas,
      keterangan_kelas,
      nama_mentor,
      harga_kelas,
    });

    res.status(200).json({
      success: true,
      message: `Course with id ${id} updated successfully`,
      updatedCourse,
    });
  } catch (error) {
    console.error("Error updating course: ", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to update course" });
  }
};

const deleteCourse = async (req, res) => {
  const { id } = req.params;

  try {
    const currentDataCourse = await courseModel.getCourse(id);

    if (!currentDataCourse) {
      return res
        .status(404)
        .json({ success: false, message: `Course with id ${id} not found` });
    }

    const deletedCourse = await courseModel.deleteCourse(id);

    if (!deletedCourse) {
      return res.status(500).json({
        success: false,
        message: "Failed to delete course",
      });
    }

    res.status(200).json({
      success: true,
      message: `Course with id ${id} has been deleted successfully`,
    });
  } catch (error) {
    console.error("Error deleting course", error.message);
    res
      .status(500)
      .json({ success: false, message: "Failed to delete course" });
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourse,
  updateCourse,
  deleteCourse,
};
