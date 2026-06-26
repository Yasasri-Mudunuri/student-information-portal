const express = require("express");

const router = express.Router();

const {
  registerStudent,
  loginStudent,
  getStudents,
} = require("../controllers/studentController");

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get("/students", getStudents);

module.exports = router;