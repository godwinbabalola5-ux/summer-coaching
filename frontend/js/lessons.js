const API_URL = "http://localhost:3000";

const params = new URLSearchParams(window.location.search);
const lessonId = params.get("id");


async function loadLesson() {

    if (!lessonId) {
        console.error("No lesson ID provided.");
        return;
    }


    try {

        /* ==============================
           GET LESSON
        ============================== */

        const lessonResponse = await fetch(
            `${API_URL}/api/lessons/${lessonId}`
        );

        const lessonData =
            await lessonResponse.json();


        if (!lessonResponse.ok) {

            throw new Error(
                lessonData.message ||
                "Unable to load lesson."
            );

        }


        const lesson = lessonData.lesson;


        console.log("Lesson loaded:", lesson);


        /* ==============================
           LESSON INFORMATION
        ============================== */

        const subject =
            lesson.subject_name || "Mathematics";

        const topic =
            lesson.topic_title || "";

        const title =
            lesson.title || "Lesson";


        const lessonNumber =
            lesson.lesson_order || 1;


        /* ==============================
           GET COURSE OUTLINE
           TO KNOW TOTAL TOPICS
        ============================== */

        let totalTopics = 12;


        /*
         * Subject IDs:
         * Mathematics = 1
         * Biology     = 2
         * Physics     = 3
         * Chemistry   = 4
         */

        const subjectId =
            lesson.subject_id ||
            lesson.subjectId ||
            (
                subject === "Mathematics" ? 1 :
                subject === "Biology" ? 2 :
                subject === "Physics" ? 3 :
                subject === "Chemistry" ? 4 :
                null
            );


        if (subjectId) {

            try {

                const outlineResponse =
                    await fetch(
                        `${API_URL}/api/course-outlines/subject/${subjectId}`
                    );


                const outlineData =
                    await outlineResponse.json();


                if (outlineResponse.ok) {

                    totalTopics =
                        outlineData.total_topics ||
                        outlineData.outlines?.length ||
                        12;

                }

            } catch (outlineError) {

                console.warn(
                    "Could not load course outline:",
                    outlineError
                );

            }

        }


        console.log(
            "Course:",
            subject,
            `${lessonNumber}/${totalTopics}`
        );


        /* ==============================
           PAGE TITLE
        ============================== */

        document.title =
            `${title} | Summer Coaching`;


        /* ==============================
           BREADCRUMB
        ============================== */

        const breadcrumb =
            document.querySelector(".breadcrumb");


        if (breadcrumb) {

            breadcrumb.innerHTML = `
                ${subject}
                <span>›</span>
                Course Outline
                <span>›</span>
                ${topic}
            `;

        }


        /* ==============================
           HERO
        ============================== */

        const subjectBadge =
            document.querySelector(".subject-badge");


        if (subjectBadge) {

            subjectBadge.textContent =
                subject.toUpperCase();

        }


        const heroTitle =
            document.querySelector(".lesson-hero h1");


        if (heroTitle) {

            heroTitle.textContent =
                topic;

        }


        const heroDescription =
            document.querySelector(".lesson-hero p");


        if (heroDescription) {

            heroDescription.textContent =
                `Study ${topic} carefully and prepare yourself for JAMB.`;

        }


        /* ==============================
           HEADER PROGRESS
        ============================== */

        const progressText =
            document.querySelector(".progress-text");


        if (progressText) {

            progressText.textContent =
                `${subject} • ${lessonNumber}/${totalTopics}`;

        }


        /* ==============================
           LESSON META
        ============================== */

        const lessonMeta =
            document.querySelector(".lesson-meta");


        if (lessonMeta) {

            lessonMeta.innerHTML = `
                <span>📖 Lesson ${lessonNumber}</span>
                <span>⏱️ Study time: 20 minutes</span>
                <span>🎯 JAMB Preparation</span>
            `;

        }


        /* ==============================
           PROGRESS CARD
        ============================== */

        const progressPercentage =
            Math.round(
                (lessonNumber / totalTopics) * 100
            );


        const progressCardText =
            document.querySelector(
                ".lesson-progress-card .progress-info p"
            );


        if (progressCardText) {

            progressCardText.textContent =
                `${lessonNumber} of ${totalTopics} ${subject} topics`;

        }


        const progressPercentageText =
            document.querySelector(
                ".lesson-progress-card .progress-info > strong"
            );


        if (progressPercentageText) {

            progressPercentageText.textContent =
                `${progressPercentage}%`;

        }


        const progressFill =
            document.querySelector(".progress-fill");


        if (progressFill) {

            progressFill.style.width =
                `${progressPercentage}%`;

        }


        /* ==============================
           LESSON CONTENT
        ============================== */

        const lessonContent =
            document.querySelector(".lesson-content");


        if (lessonContent && lesson.content) {

            lessonContent.innerHTML = `

                ${lesson.content}

                ${
                    lesson.notes
                        ? `
                        <section class="revision-box">

                            ${lesson.notes}

                        </section>
                        `
                        : ""
                }

                <section class="complete-section">

                    <h2>Finished studying?</h2>

                    <p>
                        Make sure you understand the lesson
                        before marking it complete.
                    </p>

                    <button
                        id="completeLessonBtn"
                        type="button"
                    >
                        ✓ Complete Lesson
                    </button>

                </section>

            `;

        }


        /* ==============================
           COMPLETE LESSON
        ============================== */

        const completeButton =
            document.getElementById(
                "completeLessonBtn"
            );


        if (completeButton) {

            completeButton.addEventListener(
    "click",
    async () => {

        try {

            completeButton.disabled = true;

            completeButton.textContent =
                "Saving...";

            const token =
                localStorage.getItem("studentToken");

            if (!token) {

                alert(
                    "Please log in again to complete this lesson."
                );

                window.location.href =
                    "../login.html";

                return;
            }


            const response = await fetch(
                `${API_URL}/api/progress/complete/${lessonId}`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",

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
                    "Unable to complete lesson."
                );

            }


            completeButton.textContent =
                "✓ Lesson Completed";

            completeButton.style.background =
                "#2f7d32";


        } catch (error) {

            console.error(
                "Complete lesson error:",
                error
            );

            completeButton.disabled = false;

            completeButton.textContent =
                "✓ Complete Lesson";

            alert(
                error.message ||
                "Unable to complete lesson."
            );

        }

    }
);

        }


    } catch (error) {

        console.error(
            "Lesson loading error:",
            error
        );

    }

}


/* ==============================
   START
============================== */

loadLesson();