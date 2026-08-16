/* =========================================
   DASHBOARD CONFIGURATION
========================================= */

const API_URL = "http://localhost:3000";

const studentToken =
    localStorage.getItem("studentToken");

const studentName =
    localStorage.getItem("studentName");


/* =========================================
   DOM ELEMENTS
========================================= */

const studentNameElement =
    document.getElementById("studentName");

const welcomeMessage =
    document.getElementById("welcomeMessage");

const logoutBtn =
    document.getElementById("logoutBtn");

const weekBadge =
    document.getElementById("weekBadge");

const todayLessonCard =
    document.getElementById("todayLessonCard");

const noLessonCard =
    document.getElementById("noLessonCard");

const todaySubject =
    document.getElementById("todaySubject");

const todayLessonTitle =
    document.getElementById("todayLessonTitle");

const todayLessonProgress =
    document.getElementById("todayLessonProgress");

const todayProgressBar =
    document.getElementById("todayProgressBar");

const todayContinueBtn =
    document.getElementById("todayContinueBtn");

const completedLessons =
    document.getElementById("completedLessons");

const overallProgress =
    document.getElementById("overallProgress");

const nextAssessmentDay =
    document.getElementById("nextAssessmentDay");

const learningStreak =
    document.getElementById("learningStreak");

const scheduleList =
    document.getElementById("scheduleList");

const assessmentWeekLabel =
    document.getElementById("assessmentWeekLabel");

const assessmentStatus =
    document.getElementById(
        "dashboardAssessmentStatus"
    );

const assessmentContent =
    document.getElementById(
        "assessmentDashboardContent"
    );


/* =========================================
   STUDENT INFORMATION
========================================= */

if (studentName) {

    if (studentNameElement) {

        studentNameElement.textContent =
            `Hi, ${studentName} 👋`;

    }


    if (welcomeMessage) {

        const firstName =
            studentName.split(" ")[0];

        welcomeMessage.textContent =
            `Welcome back, ${firstName} 👋`;

    }

}


/* =========================================
   AUTH CHECK
========================================= */

if (!studentToken) {

    window.location.href =
        "../login.html";

}


/* =========================================
   LOGOUT
========================================= */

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


/* =========================================
   API HELPER
========================================= */

async function apiFetch(
    endpoint,
    options = {}
) {

    const response =
        await fetch(
            `${API_URL}${endpoint}`,
            {
                ...options,

                headers: {
                    "Content-Type":
                        "application/json",

                    "Authorization":
                        `Bearer ${studentToken}`,

                    ...(options.headers || {})
                }
            }
        );


    const data =
        await response.json();


    if (!response.ok) {

        throw new Error(
            data.message ||
            "Request failed."
        );

    }


    return data;

}


/* =========================================
   LOAD OVERALL PROGRESS
========================================= */

async function loadOverallProgress() {

    try {

        /*
         * This endpoint should return:
         *
         * overall.total_lessons
         * overall.completed_lessons
         * overall.percentage
         *
         * subjects[]
         */

        const data =
            await apiFetch(
                "/api/progress/overall"
            );


        if (!data.success) {

            throw new Error(
                "Unable to load progress."
            );

        }


        const overall =
            data.overall;


        /* ===============================
           OVERALL STATS
        =============================== */

        if (completedLessons) {

            completedLessons.textContent =
                overall.completed_lessons;

        }


        if (overallProgress) {

            overallProgress.textContent =
                `${overall.percentage}%`;

        }


        /* ===============================
           SUBJECT PROGRESS
        =============================== */

        const subjectProgressMap = {

            1: "mathematicsProgress",
            2: "biologyProgress",
            3: "physicsProgress",
            4: "chemistryProgress"

        };


        data.subjects.forEach(
            subject => {

                const elementId =
                    subjectProgressMap[
                        subject.subject_id
                    ];


                const element =
                    document.getElementById(
                        elementId
                    );


                if (element) {

                    element.textContent =
                        `${subject.completed_lessons} / ${subject.total_lessons} topics`;

                }

            }
        );


    } catch (error) {

        console.error(
            "Overall progress error:",
            error
        );

    }

}


/* =========================================
   LOAD TODAY'S LESSON
========================================= */

async function loadTodayLesson() {

    try {

        const data =
            await apiFetch(
                "/api/schedule/today"
            );


        /* ===============================
           COURSE NOT STARTED
        =============================== */

        if (
            data.isCourseStarted === false
        ) {

            todayLessonCard.style.display =
                "none";

            noLessonCard.style.display =
                "block";

            noLessonCard.querySelector(
                "p"
            ).textContent =
                data.message;

            return;

        }


        /* ===============================
           NO LESSON
        =============================== */

        if (
            !data.hasLesson
        ) {

            todayLessonCard.style.display =
                "none";

            noLessonCard.style.display =
                "block";

            return;

        }


        /* ===============================
           WEEK
        =============================== */

        if (weekBadge) {

            weekBadge.textContent =
                `WEEK ${String(
                    data.weekNumber
                ).padStart(2, "0")}`;

        }


        /* ===============================
           TODAY'S LESSON
        =============================== */

        const lesson =
            data.lesson;


        todayLessonCard.style.display =
            "block";

        noLessonCard.style.display =
            "none";


        todaySubject.textContent =
            lesson.subject_name;


        todayLessonTitle.textContent =
            lesson.lesson_title;


        /*
         * Lesson position within subject.
         *
         * outline_order gives the topic number.
         */

        const lessonNumber =
            lesson.outline_order || 1;


        const totalLessons = 12;


        const lessonPercentage =
            Math.round(
                (lessonNumber /
                    totalLessons) * 100
            );


        todayLessonProgress.textContent =
            `Lesson ${lessonNumber} of ${totalLessons}`;


        todayProgressBar.style.width =
            `${lessonPercentage}%`;


        /* ===============================
           CONTINUE BUTTON
        =============================== */

        if (todayContinueBtn) {

            todayContinueBtn.href =
                `lesson.html?id=${lesson.lesson_id}`;

        }


    } catch (error) {

        console.error(
            "Today's lesson error:",
            error
        );


        todayLessonCard.style.display =
            "none";

        noLessonCard.style.display =
            "block";

    }

}


/* =========================================
   LOAD WEEKLY SCHEDULE
========================================= */

async function loadSchedule() {

    try {

        const data =
            await apiFetch(
                "/api/schedule/week"
            );


        if (!data.success) {

            throw new Error(
                "Unable to load schedule."
            );

        }


        /* ===============================
           UPDATE WEEK
        =============================== */

        if (weekBadge) {

            weekBadge.textContent =
                `WEEK ${String(
                    data.weekNumber
                ).padStart(2, "0")}`;

        }


        if (assessmentWeekLabel) {

            assessmentWeekLabel.textContent =
                `WEEK ${String(
                    data.weekNumber
                ).padStart(2, "0")}`;

        }


        /* ===============================
           EMPTY SCHEDULE
        =============================== */

        if (
            !data.schedule ||
            data.schedule.length === 0
        ) {

            scheduleList.innerHTML = `

                <p>
                    No lessons have been scheduled
                    for this week yet.
                </p>

            `;

            return;

        }


        /* ===============================
           CURRENT DAY
        =============================== */

        const today =
            new Date().toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            );


        /* ===============================
           BUILD SCHEDULE
        =============================== */

        scheduleList.innerHTML = "";


        data.schedule.forEach(
            item => {

                const isToday =
                    item.day_of_week === today;


                const dayNumber =
                    {
                        Monday: "01",
                        Tuesday: "02",
                        Wednesday: "03",
                        Thursday: "04",
                        Friday: "05"
                    }[
                        item.day_of_week
                    ] || "";


                const dayShort =
                    {
                        Monday: "MON",
                        Tuesday: "TUE",
                        Wednesday: "WED",
                        Thursday: "THU",
                        Friday: "FRI"
                    }[
                        item.day_of_week
                    ] || item.day_of_week;


                /* =========================
                   FRIDAY
                ========================= */

                if (
                    item.day_of_week ===
                    "Friday"
                ) {

                    const friday =
                        document.createElement(
                            "div"
                        );


                    friday.className =
                        `schedule-item friday ${
                            isToday
                                ? "active"
                                : ""
                        }`;


                    friday.innerHTML = `

                        <div class="day">

                            <strong>
                                ${dayShort}
                            </strong>

                            <span>
                                ${dayNumber}
                            </span>

                        </div>


                        <div class="schedule-subject">

                            <strong>
                                Weekly Assessment
                            </strong>

                            <span>
                                50 questions • 15 minutes
                            </span>

                        </div>


                        <span class="status assessment">

                            ${
                                isToday
                                    ? "Test"
                                    : "🔒 Locked"
                            }

                        </span>

                    `;


                    scheduleList.appendChild(
                        friday
                    );


                    return;

                }


                /* =========================
                   NORMAL LESSON
                ========================= */

                const itemElement =
                    document.createElement(
                        "div"
                    );


                itemElement.className =
                    `schedule-item ${
                        isToday
                            ? "active"
                            : ""
                    }`;


                itemElement.innerHTML = `

                    <div class="day">

                        <strong>
                            ${dayShort}
                        </strong>

                        <span>
                            ${dayNumber}
                        </span>

                    </div>


                    <div class="schedule-subject">

                        <strong>
                            ${item.subject_name}
                        </strong>

                        <span>
                            ${item.topic_title || item.lesson_title}
                        </span>

                    </div>


                    <span class="status ${
                        isToday
                            ? "available"
                            : ""
                    }">

                        ${
                            isToday
                                ? "Today"
                                : "Scheduled"
                        }

                    </span>

                `;


                /*
                 * Make the lesson clickable.
                 */

                if (
                    item.lesson_id
                ) {

                    itemElement.style.cursor =
                        "pointer";


                    itemElement.addEventListener(
                        "click",
                        () => {

                            window.location.href =
                                `lesson.html?id=${item.lesson_id}`;

                        }
                    );

                }


                scheduleList.appendChild(
                    itemElement
                );

            }
        );


    } catch (error) {

        console.error(
            "Schedule error:",
            error
        );


        scheduleList.innerHTML = `

            <p>
                Unable to load timetable.
            </p>

        `;

    }

}


/* =========================================
   GET NEXT ASSESSMENT DAY
========================================= */

function updateNextAssessmentDay() {

    if (!nextAssessmentDay) {
        return;
    }


    const day =
        new Date().getDay();


    /*
     * Sunday = 0
     * Monday = 1
     * ...
     * Friday = 5
     */

    if (day === 5) {

        nextAssessmentDay.textContent =
            "Today";

    }

    else if (day === 6) {

        nextAssessmentDay.textContent =
            "Next Friday";

    }

    else {

        nextAssessmentDay.textContent =
            "Friday";

    }

}


/* =========================================
   LOAD ASSESSMENT
========================================= */

async function loadAssessmentDashboard() {

    if (
        !assessmentStatus ||
        !assessmentContent
    ) {

        return;

    }


    try {

        /*
         * First get current course week.
         */

        const schedule =
            await apiFetch(
                "/api/schedule/week"
            );


        const weekNumber =
            schedule.weekNumber;


        if (assessmentWeekLabel) {

            assessmentWeekLabel.textContent =
                `WEEK ${String(
                    weekNumber
                ).padStart(2, "0")}`;

        }


        /*
         * Assessment IDs currently
         * correspond to week numbers.
         *
         * Week 1 = Assessment 1
         * Week 2 = Assessment 2
         * etc.
         */

        const assessmentId =
            weekNumber;


        /*
         * Check today's day.
         */

        const today =
            new Date().toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            );


        /* ===============================
           MONDAY - THURSDAY
        =============================== */

        if (
            today !== "Friday"
        ) {

            assessmentStatus.textContent =
                "🔒 Locked";


            assessmentStatus.classList.remove(
                "completed"
            );


            assessmentStatus.classList.add(
                "upcoming"
            );


            assessmentContent.innerHTML = `

                <div class="assessment-dashboard-empty">

                    <p>
                        Your Week ${weekNumber}
                        assessment will be available
                        on Friday.
                    </p>

                    <p>
                        📝 50 questions • ⏱️ 15 minutes
                    </p>

                </div>

            `;


            return;

        }


        /* ===============================
           FRIDAY
        =============================== */

        const data =
            await apiFetch(
                `/api/assessments/${assessmentId}/result`
            );


        /*
         * NOT COMPLETED
         */

        if (!data.completed) {

            assessmentStatus.textContent =
                "Available";


            assessmentStatus.classList.remove(
                "completed",
                "upcoming"
            );


            assessmentStatus.classList.add(
                "available"
            );


            assessmentContent.innerHTML = `

                <div class="assessment-dashboard-empty">

                    <p>
                        Your Week ${weekNumber}
                        assessment is ready.
                    </p>

                    <p>
                        50 questions • 15 minutes
                    </p>

                    <a
                        href="assessment.html?id=${assessmentId}"
                        class="continue-btn"
                    >
                        Take Assessment →
                    </a>

                </div>

            `;


            return;

        }


        /* ===============================
           COMPLETED
        =============================== */

        const result =
            data.result;


        assessmentStatus.textContent =
            "✓ Completed";


        assessmentStatus.classList.remove(
            "upcoming",
            "available"
        );


        assessmentStatus.classList.add(
            "completed"
        );


        const submittedDate =
            result.submitted_at
                ? new Date(
                    result.submitted_at
                ).toLocaleDateString(
                    "en-NG",
                    {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                    }
                )
                : "—";


        assessmentContent.innerHTML = `

            <div class="assessment-dashboard-result">

                <div class="assessment-score-box">

                    <strong>
                        ${result.score}
                    </strong>

                    <span>
                        / ${result.total_questions}
                    </span>

                </div>


                <div class="assessment-result-info">

                    <h3>
                        Week ${result.week_number}
                        Assessment Completed
                    </h3>


                    <p>
                        You scored
                        <strong>
                            ${result.percentage}%
                        </strong>
                        in your weekly assessment.
                    </p>


                    <span class="assessment-date">

                        Submitted:
                        ${submittedDate}

                    </span>

                </div>

            </div>

        `;

    } catch (error) {

        console.error(
            "Assessment dashboard error:",
            error
        );


        /*
         * If it's Monday-Thursday,
         * keep the assessment locked
         * even if result isn't available.
         */

        const today =
            new Date().toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            );


        if (today !== "Friday") {

            assessmentStatus.textContent =
                "🔒 Locked";


            assessmentContent.innerHTML = `

                <p>
                    Your weekly assessment
                    will be available on Friday.
                </p>

            `;

        }

    }

}


/* =========================================
   LEARNING STREAK
========================================= */

function updateLearningStreak() {

    /*
     * We are keeping this conservative
     * for now.
     *
     * Once we add a proper streak endpoint,
     * this can be replaced with database data.
     */

    if (learningStreak) {

        learningStreak.textContent =
            "0 Days";

    }

}


/* =========================================
   INITIALIZE DASHBOARD
========================================= */

async function initializeDashboard() {

    if (!studentToken) {
        return;
    }


    await Promise.all([

        loadOverallProgress(),

        loadTodayLesson(),

        loadSchedule(),

        loadAssessmentDashboard()

    ]);


    updateNextAssessmentDay();

    updateLearningStreak();

}


/* =========================================
   START DASHBOARD
========================================= */

initializeDashboard();