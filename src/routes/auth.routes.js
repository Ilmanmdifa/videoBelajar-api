const express = require("express");
const authController = require("../controllers/auth.controller");
const authenticate = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);
router.get("/activation", authController.activation);
router.get("/profile", authenticate, authController.profile);
router.post(
  "/upload",
  authenticate,
  upload.single("file"),
  authController.uploadProfilePic
);

module.exports = router;
