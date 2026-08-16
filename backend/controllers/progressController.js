const db = require("../config/db");


/* =========================================
   COMPLETE LESSON
========================================= */

const completeLesson = async (req, res) => {

    try {

        const studentId = req.user.id;
        const lessonId = req.params.lessonId;


        /* =====================================
           CHECK LESSON EXISTS
        ===================================== */

        const [lessons] = await db.execute(

            `
            SELECT id
            FROM lessons
            WHERE id = ?
            `,

            [lessonId]

        );


        if (lessons.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Lesson not found."

            });

        }


        /* =====================================
           CHECK EXISTING PROGRESS
        ===================================== */

        const [existing] = await db.execute(

            `
            SELECT
                id,
                completed
            FROM lesson_progress
            WHERE student_id = ?
            AND lesson_id = ?
            LIMIT 1
            `,

            [
                studentId,
                lessonId
            ]

        );


        /* =====================================
           ALREADY COMPLETED
        ===================================== */

        if (
            existing.length > 0 &&
            Number(existing[0].completed) === 1
        ) {

            return res.json({

                success: true,

                message:
                    "Lesson already completed."

            });

        }


        /* =====================================
           UPDATE EXISTING RECORD
        ===================================== */

        if (existing.length > 0) {

            await db.execute(

                `
                UPDATE lesson_progress
                SET
                    completed = 1,
                    completed_at = CURRENT_TIMESTAMP
                WHERE id = ?
                `,

                [
                    existing[0].id
                ]

            );

        }


        /* =====================================
           CREATE NEW PROGRESS RECORD
        ===================================== */

        else {

            await db.execute(

                `
                INSERT INTO lesson_progress
                (
                    student_id,
                    lesson_id,
                    completed,
                    completed_at
                )
                VALUES
                (
                    ?,
                    ?,
                    1,
                    CURRENT_TIMESTAMP
                )
                `,

                [
                    studentId,
                    lessonId
                ]

            );

        }


        /* =====================================
           SUCCESS
        ===================================== */

        res.json({

            success: true,

            message:
                "Lesson completed successfully."

        });


    } catch (error) {

        console.error(
            "Complete lesson error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while completing lesson."

        });

    }

};



/* =========================================
   GET STUDENT OVERALL PROGRESS
========================================= */

const getStudentProgress = async (req, res) => {

    try {

        const studentId = req.user.id;


        /* =====================================
           GET TOTAL + COMPLETED LESSONS
        ===================================== */

        const [overallRows] =
            await db.execute(

                `
                SELECT

                    COUNT(DISTINCT l.id)
                        AS total_lessons,

                    COUNT(
                        DISTINCT
                        CASE
                            WHEN lp.completed = 1
                            THEN l.id
                        END
                    )
                        AS completed_lessons

                FROM lessons l

                LEFT JOIN lesson_progress lp
                    ON lp.lesson_id = l.id
                    AND lp.student_id = ?
                `,

                [
                    studentId
                ]

            );


        const overall =
            overallRows[0];


        const totalLessons =
            Number(
                overall.total_lessons
            ) || 0;


        const completedLessons =
            Number(
                overall.completed_lessons
            ) || 0;


        const percentage =
            totalLessons > 0

                ? Math.round(
                    (
                        completedLessons /
                        totalLessons
                    ) * 100
                )

                : 0;


        /* =====================================
           GET SUBJECT PROGRESS
        ===================================== */

        const [subjects] =
            await db.execute(

                `
                SELECT

                    s.id AS subject_id,

                    s.name AS subject_name,

                    COUNT(DISTINCT l.id)
                        AS total_lessons,

                    COUNT(
                        DISTINCT
                        CASE
                            WHEN lp.completed = 1
                            THEN l.id
                        END
                    )
                        AS completed_lessons

                FROM subjects s

                LEFT JOIN course_outlines co
                    ON co.subject_id = s.id

                LEFT JOIN lessons l
                    ON l.outline_id = co.id

                LEFT JOIN lesson_progress lp
                    ON lp.lesson_id = l.id
                    AND lp.student_id = ?

                GROUP BY
                    s.id,
                    s.name

                ORDER BY s.id ASC
                `,

                [
                    studentId
                ]

            );


        /* =====================================
           ADD PERCENTAGE PER SUBJECT
        ===================================== */

        const subjectProgress =
            subjects.map(subject => {

                const total =
                    Number(
                        subject.total_lessons
                    ) || 0;

                const completed =
                    Number(
                        subject.completed_lessons
                    ) || 0;

                return {

                    subject_id:
                        subject.subject_id,

                    subject_name:
                        subject.subject_name,

                    total_lessons:
                        total,

                    completed_lessons:
                        completed,

                    percentage:
                        total > 0
                            ? Math.round(
                                (
                                    completed /
                                    total
                                ) * 100
                            )
                            : 0

                };

            });


        /* =====================================
           RESPONSE
        ===================================== */

        res.json({

            success: true,

            overall: {

                total_lessons:
                    totalLessons,

                completed_lessons:
                    completedLessons,

                percentage

            },

            subjects:
                subjectProgress

        });


    } catch (error) {

        console.error(
            "Get student progress error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while loading student progress."

        });

    }

};



/* =========================================
   EXPORT
========================================= */

module.exports = {

    completeLesson,

    getStudentProgress

};