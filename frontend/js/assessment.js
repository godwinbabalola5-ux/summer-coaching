const ASSESSMENT_API_URL = "http://localhost:3000";

const ASSESSMENT_ID = 1;

let questions = [];
let answers = {};

let currentQuestion = 0;

let attemptId = null;

let timerInterval = null;

let timeRemaining = 15 * 60;


/* ========================================
   ELEMENTS
======================================== */

const intro =
    document.getElementById("assessmentIntro");

const assessmentArea =
    document.getElementById("assessmentArea");

const resultArea =
    document.getElementById("resultArea");

const errorBox =
    document.getElementById("assessmentError");

const startButton =
    document.getElementById("startAssessmentBtn");

const questionNumber =
    document.getElementById("questionNumber");

const questionCategory =
    document.getElementById("questionCategory");

const questionText =
    document.getElementById("questionText");

const optionsContainer =
    document.getElementById("optionsContainer");

const previousButton =
    document.getElementById("previousBtn");

const nextButton =
    document.getElementById("nextBtn");

const submitButton =
    document.getElementById("submitBtn");

const timer =
    document.getElementById("timer");

const progressBar =
    document.getElementById("assessmentProgress");

const resultScore =
    document.getElementById("resultScore");

const resultMessage =
    document.getElementById("resultMessage");

const resultCorrect =
    document.getElementById("resultCorrect");

const resultTotal =
    document.getElementById("resultTotal");

const resultPercentage =
    document.getElementById("resultPercentage");


/* ========================================
   STUDENT INFORMATION
======================================== */

const assessmentStudentName =
    localStorage.getItem("studentName");

const assessmentStudentNameElement =
    document.getElementById("studentName");


if (
    assessmentStudentName &&
    assessmentStudentNameElement
)

    assessmentStudentNameElement.textContent =
        `Hi, ${assessmentStudentName} 👋`;




/* ========================================
   LOGOUT
======================================== */

const logoutButton =
    document.getElementById("logoutBtn");


if (logoutButton) {

    logoutButton.addEventListener(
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
   GET TOKEN
======================================== */

function getToken() {

    return localStorage.getItem(
        "studentToken"
    );

}


/* ========================================
   SHOW ERROR
======================================== */

function showError(message) {

    if (!errorBox) return;

    errorBox.hidden = false;

    errorBox.textContent = message;

}


/* ========================================
   LOAD ASSESSMENT
======================================== */

async function loadAssessment() {

    const token =
        getToken();


    if (!token) {

        showError(
            "Your session has expired. Please log in again."
        );

        return;

    }


    try {

        const response =
            await fetch(
                `${ASSESSMENT_API_URL}/api/assessments/${ASSESSMENT_ID}`,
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
                "Unable to load assessment."
            );

        }


        questions =
            data.assessment.questions || [];


        console.log(
            "Assessment loaded:",
            questions
        );


        if (questions.length === 0) {

            showError(
                "No questions have been added to this assessment yet."
            );

            return;

        }


        /*
        UPDATE QUESTION COUNT
        */

        const total =
            questions.length;


        const infoNumbers =
            document.querySelectorAll(
                ".assessment-info strong"
            );


        if (infoNumbers.length >= 1) {

            infoNumbers[0].textContent =
                total;

        }


    } catch (error) {

        console.error(
            "Assessment loading error:",
            error
        );


        showError(
            error.message
        );

    }

}


/* ========================================
   START ASSESSMENT
======================================== */

async function startAssessment() {

    const token =
        getToken();


    if (!token) {

        showError(
            "Please log in before starting the assessment."
        );

        return;

    }


    startButton.disabled = true;

    startButton.textContent =
        "Starting...";


    try {

        const response =
            await fetch(
                `${ASSESSMENT_API_URL}/api/assessments/${ASSESSMENT_ID}/start`,
                {
                    method: "POST",

                    headers: {

                        "Authorization":
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/json"

                    }
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            /*
            STUDENT ALREADY ATTEMPTED
            */

            if (response.status === 409) {

                showError(
                    "You have already started or completed this assessment. Only one attempt is allowed."
                );

                startButton.disabled = false;

                startButton.textContent =
                    "Assessment Already Started";

                return;

            }


            throw new Error(
                data.message ||
                "Unable to start assessment."
            );

        }


        attemptId =
            data.attempt_id;


        /*
        HIDE INTRO
        */

        intro.hidden = true;

        assessmentArea.hidden = false;


        /*
        RESET
        */

        currentQuestion = 0;

        answers = {};

        timeRemaining =
            15 * 60;


        /*
        START TIMER
        */

        startTimer();


        /*
        SHOW FIRST QUESTION
        */

        displayQuestion();


    } catch (error) {

        console.error(
            "Start assessment error:",
            error
        );


        showError(
            error.message
        );


        startButton.disabled = false;

        startButton.textContent =
            "Start Assessment →";

    }

}


/* ========================================
   DISPLAY QUESTION
======================================== */

function displayQuestion() {

    if (
        !questions.length ||
        !questions[currentQuestion]
    ) {

        return;

    }


    const question =
        questions[currentQuestion];


    const total =
        questions.length;


    /*
    QUESTION NUMBER
    */

    questionNumber.textContent =
        `${currentQuestion + 1} / ${total}`;


    /*
    QUESTION
    */

    questionText.textContent =
        question.question;


    /*
    CATEGORY
    */

    questionCategory.textContent =
        getQuestionCategory(
            currentQuestion
        );


    /*
    PROGRESS BAR
    */

    const percentage =
        ((currentQuestion + 1) / total) * 100;


    progressBar.style.width =
        `${percentage}%`;


    /*
    OPTIONS
    */

    optionsContainer.innerHTML = "";


    const options = [

        {
            letter: "A",
            text: question.option_a
        },

        {
            letter: "B",
            text: question.option_b
        },

        {
            letter: "C",
            text: question.option_c
        },

        {
            letter: "D",
            text: question.option_d
        }

    ];


    options.forEach(
        option => {

            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.className =
                "option";


            if (
                answers[question.id] ===
                option.letter
            ) {

                button.classList.add(
                    "selected"
                );

            }


            button.innerHTML = `

                <span class="option-letter">
                    ${option.letter}
                </span>

                <span>
                    ${escapeHtml(
                        option.text
                    )}
                </span>

            `;


            button.addEventListener(
                "click",
                () => {

                    selectAnswer(
                        question.id,
                        option.letter
                    );

                }
            );


            optionsContainer.appendChild(
                button
            );

        }
    );


    /*
    PREVIOUS BUTTON
    */

    previousButton.disabled =
        currentQuestion === 0;


    /*
    NEXT / SUBMIT
    */

    if (
        currentQuestion ===
        total - 1
    ) {

        nextButton.hidden = true;

        submitButton.hidden = false;

    } else {

        nextButton.hidden = false;

        submitButton.hidden = true;

    }

}


/* ========================================
   SELECT ANSWER
======================================== */

function selectAnswer(
    questionId,
    answer
) {

    answers[questionId] =
        answer;


    displayQuestion();

}


/* ========================================
   NEXT QUESTION
======================================== */

nextButton.addEventListener(
    "click",
    () => {

        if (
            currentQuestion <
            questions.length - 1
        ) {

            currentQuestion++;

            displayQuestion();

        }

    }
);


/* ========================================
   PREVIOUS QUESTION
======================================== */

previousButton.addEventListener(
    "click",
    () => {

        if (
            currentQuestion > 0
        ) {

            currentQuestion--;

            displayQuestion();

        }

    }
);


/* ========================================
   START TIMER
======================================== */

function startTimer() {

    clearInterval(
        timerInterval
    );


    updateTimer();


    timerInterval =
        setInterval(
            () => {

                timeRemaining--;


                updateTimer();


                if (
                    timeRemaining <= 0
                ) {

                    clearInterval(
                        timerInterval
                    );


                    alert(
                        "Time is up! Your assessment will be submitted automatically."
                    );


                    submitAssessment();

                }

            },
            1000
        );

}


/* ========================================
   UPDATE TIMER
======================================== */

function updateTimer() {

    const minutes =
        Math.floor(
            timeRemaining / 60
        );


    const seconds =
        timeRemaining % 60;


    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


    /*
    WARNING
    */

    if (
        timeRemaining <= 60
    ) {

        timer.style.color =
            "#c62828";

    }

}


/* ========================================
   SUBMIT BUTTON
======================================== */

submitButton.addEventListener(
    "click",
    () => {

        const unanswered =
            questions.filter(
                question =>
                    !answers[question.id]
            ).length;


        if (unanswered > 0) {

            const confirmSubmit =
                confirm(
                    `You have ${unanswered} unanswered question(s). Are you sure you want to submit?`
                );


            if (!confirmSubmit) {

                return;

            }

        }


        submitAssessment();

    }
);


/* ========================================
   SUBMIT ASSESSMENT
======================================== */

async function submitAssessment() {

    if (!attemptId) {

        return;

    }


    clearInterval(
        timerInterval
    );


    submitButton.disabled =
        true;


    submitButton.textContent =
        "Submitting...";


    const token =
        getToken();


    try {

        const response =
            await fetch(
                `${ASSESSMENT_API_URL}/api/assessments/${ASSESSMENT_ID}/submit`,
                {

                    method: "POST",

                    headers: {

                        "Authorization":
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        attempt_id:
                            attemptId,

                        answers:
                            answers

                    })

                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Unable to submit assessment."
            );

        }


        /*
        HIDE ASSESSMENT
        */

        assessmentArea.hidden =
            true;


        /*
        SHOW RESULT
        */

        resultArea.hidden =
            false;


        const score =
            data.score || 0;


        const total =
            data.total_questions ||
            questions.length;


        const percentage =
            data.percentage ||
            0;


        resultScore.textContent =
    `${score} / ${total}`;


resultMessage.textContent =
    `You scored ${percentage}%. Well done for completing your Week 1 assessment.`;


if (resultCorrect) {

    resultCorrect.textContent =
        score;

}


if (resultTotal) {

    resultTotal.textContent =
        total;

}


if (resultPercentage) {

    resultPercentage.textContent =
        `${percentage}%`;

}


    } catch (error) {

        console.error(
            "Submit assessment error:",
            error
        );


        showError(
            error.message
        );


        submitButton.disabled =
            false;


        submitButton.textContent =
            "Submit Assessment";

    }

}


/* ========================================
   QUESTION CATEGORY
======================================== */

function getQuestionCategory(index) {

    if (index < 12) {

        return "Mathematics";

    }


    if (index < 24) {

        return "Biology";

    }


    if (index < 36) {

        return "Physics";

    }


    return "Chemistry";

}


/* ========================================
   ESCAPE HTML
======================================== */

function escapeHtml(value) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        value || "";


    return div.innerHTML;

}


/* ========================================
   START
======================================== */

if (startButton) {

    startButton.addEventListener(
        "click",
        startAssessment
    );

}


async function initializeAssessment() {

    loadAssessment();

}

initializeAssessment();