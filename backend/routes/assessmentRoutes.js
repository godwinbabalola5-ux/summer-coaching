const express = require("express");

const router = express.Router();


const {
    getAssessment,
    startAssessment,
    submitAssessment,
    getAssessmentResult
} = require("../controllers/assessmentController");


const authMiddleware =
    require("../middleware/authMiddleware");


/*
========================================
GET ASSESSMENT
========================================
*/

router.get(
    "/:id",
    authMiddleware,
    getAssessment
);


/*
========================================
START ASSESSMENT
========================================
*/

router.post(
    "/:id/start",
    authMiddleware,
    startAssessment
);


/*
========================================
SUBMIT ASSESSMENT
========================================
*/

router.post(
    "/:id/submit",
    authMiddleware,
    submitAssessment
);


router.get(
    "/:id/result",
    authMiddleware,
    getAssessmentResult
);


module.exports = router;