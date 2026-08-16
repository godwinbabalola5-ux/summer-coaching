const express = require("express");

const {
    getLessonById,
    getLessonsBySubject,
    getTodaysLesson
} = require("../controllers/lessonController");

const router = express.Router();

router.get("/subject/:subjectId", getLessonsBySubject);
router.get("/today", getTodaysLesson);

router.get("/:id", getLessonById);

module.exports = router;