const db = require("../config/db");


/*
========================================
CHECK ASSESSMENT DAY
========================================

JavaScript:
Sunday    = 0
Monday    = 1
Tuesday   = 2
Wednesday = 3
Thursday  = 4
Friday    = 5
Saturday  = 6
*/

const isFriday = () => {
    return new Date().getDay() === 5;
};


/*
========================================
GET ASSESSMENT
========================================
*/

const getAssessment = async (req, res) => {

    try {

        const assessmentId = req.params.id;


        /*
        ASSESSMENT ONLY AVAILABLE ON FRIDAY
        */

        if (!isFriday()) {

            return res.status(403).json({
                success: false,
                message:
                    "The weekly assessment is only available on Friday."
            });

        }


        const [assessments] =
            await db.execute(
                `
                SELECT
                    id,
                    title,
                    week_number,
                    duration_minutes,
                    total_questions
                FROM assessments
                WHERE id = ?
                `,
                [assessmentId]
            );


        if (assessments.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Assessment not found."
            });

        }


        const assessment =
            assessments[0];


        /*
        ========================================
        GET QUESTIONS
        ========================================
        */

        const [questions] =
            await db.execute(
                `
                SELECT
                    id,
                    question,
                    option_a,
                    option_b,
                    option_c,
                    option_d
                FROM assessment_questions
                WHERE assessment_id = ?
                ORDER BY id ASC
                `,
                [assessmentId]
            );


        res.json({

            success: true,

            assessment: {
                ...assessment,
                questions
            }

        });


    } catch (error) {

        console.error(
            "Get assessment error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while loading assessment."

        });

    }

};



/*
========================================
START ASSESSMENT
========================================
*/

const startAssessment = async (req, res) => {

    try {

        const assessmentId = req.params.id;

        const studentId =
            req.user.id;


        /*
        ========================================
        ASSESSMENT ONLY AVAILABLE ON FRIDAY
        ========================================
        */

        if (!isFriday()) {

            return res.status(403).json({

                success: false,

                message:
                    "The weekly assessment is only available on Friday."

            });

        }


        /*
        ========================================
        CHECK WHETHER ASSESSMENT EXISTS
        ========================================
        */

        const [assessments] =
            await db.execute(
                `
                SELECT
                    id,
                    week_number
                FROM assessments
                WHERE id = ?
                `,
                [assessmentId]
            );


        if (assessments.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Assessment not found."

            });

        }


        /*
        ========================================
        CHECK WHETHER STUDENT ALREADY ATTEMPTED IT
        ========================================
        */

        const [existing] =
            await db.execute(
                `
                SELECT
                    id,
                    status,
                    score,
                    percentage
                FROM assessment_attempts
                WHERE assessment_id = ?
                AND student_id = ?
                `,
                [
                    assessmentId,
                    studentId
                ]
            );


        if (existing.length > 0) {

            return res.status(409).json({

                success: false,

                message:
                    "You have already started or completed this assessment.",

                attempt:
                    existing[0]

            });

        }


        /*
        ========================================
        CREATE ATTEMPT
        ========================================
        */

        const [result] =
            await db.execute(
                `
                INSERT INTO assessment_attempts
                (
                    assessment_id,
                    student_id
                )
                VALUES (?, ?)
                `,
                [
                    assessmentId,
                    studentId
                ]
            );


        res.status(201).json({

            success: true,

            message:
                "Assessment started successfully.",

            attempt_id:
                result.insertId

        });


    } catch (error) {

        console.error(
            "Start assessment error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while starting assessment."

        });

    }

};



/*
========================================
SUBMIT ASSESSMENT
========================================
*/

const submitAssessment = async (req, res) => {

    const connection =
        await db.getConnection();

    try {

        const assessmentId =
            req.params.id;

        const studentId =
            req.user.id;

        const {
            attempt_id,
            answers
        } = req.body;


        /*
        ========================================
        ASSESSMENT ONLY AVAILABLE ON FRIDAY
        ========================================
        */

        if (!isFriday()) {

            connection.release();

            return res.status(403).json({

                success: false,

                message:
                    "The weekly assessment can only be submitted on Friday."

            });

        }


        /*
        ========================================
        CHECK INPUT
        ========================================
        */

        if (!attempt_id || !answers) {

            connection.release();

            return res.status(400).json({

                success: false,

                message:
                    "Assessment answers are required."

            });

        }


        /*
        ========================================
        GET STUDENT ATTEMPT
        ========================================
        */

        const [attempts] =
            await connection.execute(
                `
                SELECT
                    id,
                    assessment_id,
                    student_id,
                    status
                FROM assessment_attempts
                WHERE id = ?
                AND assessment_id = ?
                AND student_id = ?
                LIMIT 1
                `,
                [
                    attempt_id,
                    assessmentId,
                    studentId
                ]
            );


        if (attempts.length === 0) {

            connection.release();

            return res.status(404).json({

                success: false,

                message:
                    "Assessment attempt not found."

            });

        }


        const attempt =
            attempts[0];


        /*
        ========================================
        PREVENT SECOND SUBMISSION
        ========================================
        */

        if (
            attempt.status ===
            "completed"
        ) {

            connection.release();

            return res.status(409).json({

                success: false,

                message:
                    "This assessment has already been submitted."

            });

        }


        /*
        ========================================
        GET QUESTIONS AND CORRECT ANSWERS
        ========================================
        */

        const [questions] =
            await connection.execute(
                `
                SELECT
                    id,
                    correct_answer
                FROM assessment_questions
                WHERE assessment_id = ?
                ORDER BY id ASC
                `,
                [assessmentId]
            );


        if (questions.length === 0) {

            connection.release();

            return res.status(400).json({

                success: false,

                message:
                    "This assessment has no questions."

            });

        }


        await connection.beginTransaction();


        let score = 0;


        /*
        ========================================
        SAVE ANSWERS
        ========================================
        */

        for (
            const question
            of questions
        ) {

            const selectedAnswer =
                answers[question.id] ||
                null;


            const isCorrect =
                selectedAnswer &&
                selectedAnswer ===
                question.correct_answer
                    ? 1
                    : 0;


            if (isCorrect) {

                score++;

            }


            await connection.execute(
                `
                INSERT INTO assessment_answers
                (
                    attempt_id,
                    question_id,
                    selected_answer,
                    is_correct
                )
                VALUES (?, ?, ?, ?)
                `,
                [
                    attempt_id,
                    question.id,
                    selectedAnswer,
                    isCorrect
                ]
            );

        }


        /*
        ========================================
        CALCULATE PERCENTAGE
        ========================================
        */

        const percentage =
            Number(
                (
                    (score / questions.length)
                    * 100
                ).toFixed(2)
            );


        /*
        ========================================
        MARK ATTEMPT COMPLETED
        ========================================
        */

        await connection.execute(
            `
            UPDATE assessment_attempts
            SET
                submitted_at =
                    CURRENT_TIMESTAMP,

                score = ?,

                percentage = ?,

                status =
                    'completed'

            WHERE id = ?
            `,
            [
                score,
                percentage,
                attempt_id
            ]
        );


        await connection.commit();

        connection.release();


        /*
        ========================================
        SEND RESULT
        ========================================
        */

        res.json({

            success: true,

            message:
                "Assessment submitted successfully.",

            score: score,

            total_questions:
                questions.length,

            percentage: percentage

        });


    } catch (error) {

        await connection.rollback();

        connection.release();


        console.error(
            "Submit assessment error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while submitting assessment."

        });

    }

};



/*
========================================
GET STUDENT ASSESSMENT RESULT
========================================
*/

const getAssessmentResult = async (req, res) => {

    try {

        const assessmentId =
            req.params.id;

        const studentId =
            req.user.id;


        const [results] =
            await db.execute(
                `
                SELECT
                    aa.id AS attempt_id,
                    aa.assessment_id,
                    aa.student_id,
                    aa.score,
                    aa.percentage,
                    aa.status,
                    aa.started_at,
                    aa.submitted_at,
                    a.title,
                    a.week_number,
                    a.total_questions

                FROM assessment_attempts aa

                INNER JOIN assessments a
                    ON a.id = aa.assessment_id

                WHERE aa.assessment_id = ?
                AND aa.student_id = ?
                AND aa.status = 'completed'

                LIMIT 1
                `,
                [
                    assessmentId,
                    studentId
                ]
            );


        if (results.length === 0) {

            return res.json({

                success: true,

                completed: false,

                result: null

            });

        }


        res.json({

            success: true,

            completed: true,

            result: results[0]

        });


    } catch (error) {

        console.error(
            "Get assessment result error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Server error while loading assessment result."

        });

    }

};



module.exports = {

    getAssessment,

    startAssessment,

    submitAssessment,

    getAssessmentResult

};