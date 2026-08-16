const express = require("express");

const {
    completeLesson,
    getStudentProgress
} = require("../controllers/progressController");

const verifyToken =
    require("../middleware/authMiddleware");

const router = express.Router();


/* =========================================
   GET STUDENT PROGRESS
========================================= */

router.get(
    "/overall",
    verifyToken,
    getStudentProgress
);


/* =========================================
   COMPLETE LESSON
========================================= */

router.post(
    "/complete/:lessonId",
    verifyToken,
    completeLesson
);


module.exports = router;