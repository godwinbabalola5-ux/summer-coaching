const db = require("../config/db");


/*
=========================================
COURSE CONFIGURATION
=========================================
*/

const COURSE_START_DATE =
    new Date("2026-08-17T00:00:00");

const TOTAL_WEEKS = 12;


/*
=========================================
GET CURRENT COURSE WEEK
=========================================
*/

const getCurrentCourseWeek = () => {

    const today = new Date();

    const start = new Date(
        COURSE_START_DATE
    );

    start.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);


    /*
    Course has not started yet
    */

    if (today < start) {

        return 0;

    }


    const difference =
        today - start;


    const daysPassed =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const weekNumber =
        Math.floor(
            daysPassed / 7
        ) + 1;


    return weekNumber;

};


/*
=========================================
GET TODAY'S LESSON
=========================================
*/

const getTodayLesson = async (req, res) => {

    try {

        const days = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
        ];


        const today =
            days[new Date().getDay()];


        /*
        =====================================
        COURSE NOT STARTED
        =====================================
        */

        const weekNumber =
            getCurrentCourseWeek();


        if (weekNumber === 0) {

            return res.json({

                success: true,

                isCourseStarted: false,

                isTeachingDay: false,

                message:
                    "The summer coaching program starts on Monday, August 17, 2026."

            });

        }


        /*
        =====================================
        COURSE FINISHED
        =====================================
        */

        if (
            weekNumber >
            TOTAL_WEEKS
        ) {

            return res.json({

                success: true,

                isCourseFinished: true,

                isTeachingDay: false,

                message:
                    "The 12-week summer coaching program has ended."

            });

        }


        /*
        =====================================
        SUNDAY
        =====================================
        */

        if (today === "Sunday") {

            return res.json({

                success: true,

                isCourseStarted: true,

                isTeachingDay: false,

                weekNumber,

                dayOfWeek: today,

                message:
                    "There is no scheduled lesson today."

            });

        }


        /*
        =====================================
        FRIDAY
        =====================================

        Friday is reserved for assessment.

        There is no normal lesson here.
        */

        if (today === "Friday") {

            return res.json({

                success: true,

                isCourseStarted: true,

                isTeachingDay: false,

                isAssessmentDay: true,

                weekNumber,

                dayOfWeek: today,

                message:
                    `Week ${weekNumber} assessment day.`

            });

        }


        /*
        =====================================
        GET TODAY'S LESSON
        =====================================
        */

        const [rows] =
            await db.execute(
                `
                SELECT

                    ws.id AS schedule_id,

                    ws.week_number,

                    ws.day_of_week,

                    s.id AS subject_id,

                    s.name AS subject_name,

                    l.id AS lesson_id,

                    l.title AS lesson_title,

                    l.lesson_order,

                    co.id AS outline_id,

                    co.title AS topic_title,

                    co.outline_order

                FROM weekly_schedule ws

                JOIN subjects s
                    ON ws.subject_id = s.id

                LEFT JOIN lessons l
                    ON ws.lesson_id = l.id

                LEFT JOIN course_outlines co
                    ON l.outline_id = co.id

                WHERE ws.day_of_week = ?

                AND ws.week_number = ?

                LIMIT 1
                `,
                [
                    today,
                    weekNumber
                ]
            );


        /*
        =====================================
        NO LESSON
        =====================================
        */

        if (rows.length === 0) {

            return res.json({

                success: true,

                isCourseStarted: true,

                isTeachingDay: true,

                hasLesson: false,

                weekNumber,

                dayOfWeek: today,

                message:
                    "No lesson has been scheduled for today."

            });

        }


        const lesson =
            rows[0];


        /*
        =====================================
        SEND LESSON
        =====================================
        */

        res.json({

            success: true,

            isCourseStarted: true,

            isTeachingDay: true,

            hasLesson: true,

            weekNumber,

            dayOfWeek: today,

            lesson

        });


    } catch (error) {

        console.error(
            "Get today's lesson error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while loading today's lesson."

        });

    }

};



/*
=========================================
GET WEEKLY TIMETABLE
=========================================
*/

const getWeeklySchedule = async (req, res) => {

    try {

        let weekNumber =
            req.params.weekNumber;


        /*
        =====================================
        AUTOMATIC CURRENT WEEK
        =====================================
        */

        if (!weekNumber) {

            weekNumber =
                getCurrentCourseWeek();

        }


        weekNumber =
            Number(weekNumber);


        /*
        =====================================
        VALIDATE WEEK
        =====================================
        */

        if (
            !Number.isInteger(
                weekNumber
            ) ||
            weekNumber < 1 ||
            weekNumber > TOTAL_WEEKS
        ) {

            return res.status(400).json({

                success: false,

                message:
                    `Week number must be between 1 and ${TOTAL_WEEKS}.`

            });

        }


        /*
        =====================================
        GET WEEKLY SCHEDULE
        =====================================
        */

        const [schedule] =
            await db.execute(
                `
                SELECT

                    ws.id AS schedule_id,

                    ws.week_number,

                    ws.day_of_week,

                    s.id AS subject_id,

                    s.name AS subject_name,

                    l.id AS lesson_id,

                    l.title AS lesson_title,

                    l.lesson_order,

                    co.id AS outline_id,

                    co.title AS topic_title,

                    co.outline_order

                FROM weekly_schedule ws

                JOIN subjects s
                    ON ws.subject_id = s.id

                LEFT JOIN lessons l
                    ON ws.lesson_id = l.id

                LEFT JOIN course_outlines co
                    ON l.outline_id = co.id

                WHERE ws.week_number = ?

                ORDER BY
                    FIELD(
                        ws.day_of_week,
                        'Monday',
                        'Tuesday',
                        'Wednesday',
                        'Thursday',
                        'Friday'
                    )
                `,
                [weekNumber]
            );


        /*
        =====================================
        RESPONSE
        =====================================
        */

        res.json({

            success: true,

            weekNumber,

            totalWeeks:
                TOTAL_WEEKS,

            schedule

        });


    } catch (error) {

        console.error(
            "Get weekly schedule error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while loading weekly schedule."

        });

    }

};



/*
=========================================
EXPORT
=========================================
*/

module.exports = {

    getTodayLesson,

    getWeeklySchedule

};