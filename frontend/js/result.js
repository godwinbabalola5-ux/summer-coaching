const RESULT_API_URL = "http://localhost:3000";

const RESULT_ASSESSMENT_ID = 1;


/* ========================================
   ELEMENTS
======================================== */

const resultLoading =
    document.getElementById("resultLoading");

const resultArea =
    document.getElementById("resultArea");

const resultError =
    document.getElementById("resultError");

const resultErrorMessage =
    document.getElementById("resultErrorMessage");

const assessmentTitle =
    document.getElementById("assessmentTitle");

const resultScore =
    document.getElementById("resultScore");

const resultMessage =
    document.getElementById("resultMessage");

const resultCorrect =
    document.getElementById("resultCorrect");

const resultIncorrect =
    document.getElementById("resultIncorrect");

const resultUnanswered =
    document.getElementById("resultUnanswered");

const resultPercentage =
    document.getElementById("resultPercentage");

const resultAttemptStatus =
    document.getElementById("resultAttemptStatus");

const resultSubmitted =
    document.getElementById("resultSubmitted");


/* ========================================
   TOKEN
======================================== */

function getToken() {

    return localStorage.getItem(
        "studentToken"
    );

}


/* ========================================
   SHOW ERROR
======================================== */

function showResultError(message) {

    if (resultLoading) {
        resultLoading.hidden = true;
    }

    if (resultArea) {
        resultArea.hidden = true;
    }

    if (resultError) {
        resultError.hidden = false;
    }

    if (resultErrorMessage) {
        resultErrorMessage.textContent =
            message;
    }

}


/* ========================================
   FORMAT DATE
======================================== */

function formatResultDate(dateString) {

    if (!dateString) {
        return "—";
    }

    const date =
        new Date(dateString);

    return date.toLocaleDateString(
        "en-NG",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


/* ========================================
   LOAD RESULT
======================================== */

async function loadAssessmentResult() {

    const token =
        getToken();


    if (!token) {

        showResultError(
            "Your session has expired. Please log in again."
        );

        return;

    }


    try {

        const response =
            await fetch(
                `${RESULT_API_URL}/api/assessments/${RESULT_ASSESSMENT_ID}/result`,
                {
                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Unable to load assessment result."
            );

        }


        /*
        ========================================
        NO COMPLETED RESULT
        ========================================
        */

        if (
            !data.completed ||
            !data.result
        ) {

            showResultError(
                "You have not completed this assessment yet."
            );

            return;

        }


        const result =
            data.result;


        /*
        ========================================
        SCORE
        ========================================
        */

        const score =
            Number(result.score) || 0;

        const total =
            Number(result.total_questions) || 50;

        const percentage =
            Number(result.percentage) || 0;


        /*
        ========================================
        CALCULATE ANSWER BREAKDOWN
        ========================================
        */

        const correct =
            score;


        const unanswered =
            Number(
                result.unanswered || 0
            );


        const incorrect =
            total -
            correct -
            unanswered;


        /*
        ========================================
        UPDATE PAGE
        ========================================
        */

        if (assessmentTitle) {

            assessmentTitle.textContent =
                result.title ||
                `Week ${result.week_number} Assessment`;

        }


        if (resultScore) {

            resultScore.textContent =
                `${score} / ${total}`;

        }


        if (resultMessage) {

            resultMessage.textContent =
                `You scored ${percentage}% in your Week ${result.week_number} assessment.`;

        }


        if (resultCorrect) {

            resultCorrect.textContent =
                correct;

        }


        if (resultIncorrect) {

            resultIncorrect.textContent =
                Math.max(0, incorrect);

        }


        if (resultUnanswered) {

            resultUnanswered.textContent =
                unanswered;

        }


        if (resultPercentage) {

            resultPercentage.textContent =
                `${percentage}%`;

        }


        if (resultAttemptStatus) {

            resultAttemptStatus.textContent =
                "You have used your only attempt for this assessment.";

        }


        if (resultSubmitted) {

            resultSubmitted.textContent =
                formatResultDate(
                    result.submitted_at
                );

        }


        /*
        ========================================
        SHOW RESULT
        ========================================
        */

        if (resultLoading) {
            resultLoading.hidden = true;
        }

        if (resultError) {
            resultError.hidden = true;
        }

        if (resultArea) {
            resultArea.hidden = false;
        }


    } catch (error) {

        console.error(
            "Assessment result error:",
            error
        );


        showResultError(
            error.message
        );

    }

}


/* ========================================
   LOAD STUDENT NAME
======================================== */

const studentName =
    localStorage.getItem("studentName");

const studentNameElement =
    document.getElementById("studentName");


if (
    studentName &&
    studentNameElement
) {

    studentNameElement.textContent =
        `Hi, ${studentName} 👋`;

}


/* ========================================
   LOGOUT
======================================== */

const logoutBtn =
    document.getElementById("logoutBtn");


if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        () => {

            localStorage.removeItem(
                "studentToken"
            );

            localStorage.removeItem(
                "studentName"
            );

            localStorage.removeItem(
                "studentEmail"
            );

            window.location.href =
                "../login.html";

        }
    );

}


/* ========================================
   START
======================================== */

loadAssessmentResult();