const express = require("express");
const courseController = require("../controllers/course.controller");
const authenticate = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", courseController.createCourse);
router.get("/", authenticate, courseController.getAllCourses);
router.get("/:id", courseController.getCourse);
router.put("/:id", courseController.updateCourse);
router.delete("/:id", courseController.deleteCourse);

module.exports = router;
