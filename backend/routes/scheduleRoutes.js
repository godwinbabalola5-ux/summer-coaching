const express = require("express");

const {
    getTodayLesson,
    getWeeklySchedule
} = require("../controllers/scheduleController");

const verifyToken =
    require("../middleware/authMiddleware");

const router =
    express.Router();


/*
 * Today's lesson
 */

router.get(
    "/today",
    verifyToken,
    getTodayLesson
);


/*
 * Current weekly timetable
 */

router.get(
    "/week",
    verifyToken,
    getWeeklySchedule
);


/*
 * Specific week
 *
 * Example:
 * /api/schedule/week/1
 */

router.get(
    "/week/:weekNumber",
    verifyToken,
    getWeeklySchedule
);


module.exports = router;