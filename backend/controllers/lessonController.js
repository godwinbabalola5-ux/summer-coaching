const db = require("../config/db");


// ==========================================
// GET LESSON BY ID
// ==========================================
const getLessonById = async (req, res) => {
    try {
        const lessonId = req.params.id;

        const [lessons] = await db.execute(
            `SELECT
                l.id,
                l.outline_id,
                co.subject_id,
                l.title,
                l.content,
                l.notes,
                l.diagram_url,
                l.lesson_order,
                co.title AS topic_title,
                s.name AS subject_name
             FROM lessons l
             JOIN course_outlines co
                ON l.outline_id = co.id
             JOIN subjects s
                ON co.subject_id = s.id
             WHERE l.id = ?`,
            [lessonId]
        );

        if (lessons.length === 0) {
            return res.status(404).json({
                message: "Lesson not found."
            });
        }

        res.json({
            lesson: lessons[0]
        });

    } catch (error) {
        console.error("Get lesson error:", error);

        res.status(500).json({
            message: "Server error while loading lesson."
        });
    }
};


// ==========================================
// GET LESSONS BY SUBJECT
// ==========================================
const getLessonsBySubject = async (req, res) => {
    try {
        const subjectId = req.params.subjectId;

        const [lessons] = await db.execute(
            `SELECT
                l.id,
                l.outline_id,
                co.subject_id,
                l.title,
                l.lesson_order,
                co.title AS topic_title,
                s.name AS subject_name
             FROM lessons l
             JOIN course_outlines co
                ON l.outline_id = co.id
             JOIN subjects s
                ON co.subject_id = s.id
             WHERE s.id = ?
             ORDER BY co.outline_order, l.lesson_order`,
            [subjectId]
        );

        res.json({
            lessons
        });

    } catch (error) {
        console.error("Get lessons error:", error);

        res.status(500).json({
            message: "Server error while loading lessons."
        });
    }
};


// ==========================================
// GET TODAY'S LESSON
// ==========================================
const getTodaysLesson = async (req, res) => {
    try {

        // ==========================================
        // COURSE START DATE
        // Monday, August 17, 2026
        // ==========================================
        const courseStartDate = new Date("2026-08-17T00:00:00");

        const today = new Date();

        // Remove time from today's date
        const todayDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        const startDate = new Date(
            courseStartDate.getFullYear(),
            courseStartDate.getMonth(),
            courseStartDate.getDate()
        );


        // ==========================================
        // COURSE HAS NOT STARTED
        // ==========================================
        if (todayDate < startDate) {
            return res.json({
                courseStarted: false,
                message: "The course has not started yet."
            });
        }


        // ==========================================
        // CALCULATE DAYS SINCE COURSE START
        // ==========================================
        const differenceInTime = todayDate - startDate;

        const daysSinceStart = Math.floor(
            differenceInTime / (1000 * 60 * 60 * 24)
        );


        // ==========================================
        // CALCULATE COURSE WEEK
        // ==========================================
        const weekNumber =
            Math.floor(daysSinceStart / 7) + 1;


        // ==========================================
        // DETERMINE DAY OF WEEK
        // ==========================================
        const dayIndex = todayDate.getDay();

        const days = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
        ];

        const dayOfWeek = days[dayIndex];


        // ==========================================
        // WEEKEND
        // ==========================================
        if (
            dayOfWeek === "Saturday" ||
            dayOfWeek === "Sunday"
        ) {
            return res.json({
                courseStarted: true,
                weekNumber,
                dayOfWeek,
                isWeekend: true,
                isAssessmentDay: false,
                message: "No lessons are scheduled for the weekend."
            });
        }


        // ==========================================
        // FRIDAY = ASSESSMENT DAY
        // ==========================================
        if (dayOfWeek === "Friday") {
            return res.json({
                courseStarted: true,
                weekNumber,
                dayOfWeek,
                isWeekend: false,
                isAssessmentDay: true,
                message: "Today is assessment day."
            });
        }


        // ==========================================
        // GET TODAY'S SCHEDULED LESSON
        // ==========================================
        const [schedule] = await db.execute(
            `SELECT
                ws.id AS schedule_id,
                ws.week_number,
                ws.day_of_week,

                l.id AS lesson_id,
                l.title AS lesson_title,
                l.outline_id,
                l.content,
                l.notes,
                l.diagram_url,
                l.lesson_order,

                co.title AS topic_title,

                s.id AS subject_id,
                s.name AS subject_name

             FROM weekly_schedule ws

             JOIN lessons l
                ON ws.lesson_id = l.id

             JOIN course_outlines co
                ON l.outline_id = co.id

             JOIN subjects s
                ON ws.subject_id = s.id

             WHERE ws.week_number = ?
             AND ws.day_of_week = ?`,
            [weekNumber, dayOfWeek]
        );


        // ==========================================
        // NO LESSON FOUND
        // ==========================================
        if (schedule.length === 0) {
            return res.status(404).json({
                courseStarted: true,
                weekNumber,
                dayOfWeek,
                isWeekend: false,
                isAssessmentDay: false,
                message: "No lesson is scheduled for today."
            });
        }


        // ==========================================
        // RETURN TODAY'S LESSON
        // ==========================================
        res.json({
            courseStarted: true,
            weekNumber,
            dayOfWeek,
            isWeekend: false,
            isAssessmentDay: false,
            lesson: schedule[0]
        });

    } catch (error) {

        console.error(
            "Get today's lesson error:",
            error
        );

        res.status(500).json({
            message: "Server error while loading today's lesson."
        });
    }
};


// ==========================================
// EXPORT CONTROLLERS
// ==========================================
module.exports = {
    getLessonById,
    getLessonsBySubject,
    getTodaysLesson
};