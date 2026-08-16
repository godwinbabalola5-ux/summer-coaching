const db = require("../config/db");


/* =========================================
   GET COURSE OUTLINE
========================================= */

const getCourseOutline = async (req, res) => {

    try {

        const subjectId = req.params.subjectId;
        const studentId = req.user.id;


        const [outlines] = await db.execute(

            `
            SELECT
                co.id,
                co.subject_id,
                co.title,
                co.description,
                co.outline_order,

                l.id AS lesson_id,

                CASE
                    WHEN lp.id IS NOT NULL
                         AND lp.completed = 1
                    THEN 1
                    ELSE 0
                END AS completed

            FROM course_outlines co

            LEFT JOIN lessons l
                ON l.outline_id = co.id

            LEFT JOIN lesson_progress lp
                ON lp.lesson_id = l.id
                AND lp.student_id = ?

            WHERE co.subject_id = ?

            ORDER BY co.outline_order ASC
            `,

            [
                studentId,
                subjectId
            ]

        );


        /* =====================================
           CALCULATE PROGRESS
        ===================================== */

        const totalTopics =
            outlines.length;


        const completedTopics =
            outlines.filter(
                topic =>
                    Number(topic.completed) === 1
            ).length;


        const percentage =
            totalTopics > 0
                ? Math.round(
                    (
                        completedTopics /
                        totalTopics
                    ) * 100
                )
                : 0;


        res.json({

            success: true,

            subject_id: Number(subjectId),

            total_topics: totalTopics,

            completed_topics:
                completedTopics,

            percentage,

            outlines

        });


    } catch (error) {

        console.error(
            "Get course outline error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while loading course outline."

        });

    }

};


module.exports = {
    getCourseOutline
};