const express = require("express");
const courseController = require("../controllers/course.controller");

const router = express.Router();

router.post(
  "/courses",
  (req, res, next) => {
    console.log("Received a POST request at /courses");
    next();
  },
  courseController.createCourse
);

router.post("/", courseController.createCourse);
router.get("/", courseController.getAllCourses);
router.get("/:id", courseController.getCourse);
router.put("/:id", courseController.updateCourse);
router.delete("/:id", courseController.deleteCourse);

module.exports = router;
