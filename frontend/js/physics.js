const API_URL = "http://localhost:3000";
const SUBJECT_ID = 3;

const outlineContainer =
    document.getElementById("courseOutline");

const loading =
    document.getElementById("outlineLoading");

const errorBox =
    document.getElementById("outlineError");

const errorMessage =
    document.getElementById("errorMessage");

const topicCount =
    document.getElementById("topicCount");

const progressLabel =
    document.getElementById("progressLabel");

const courseProgress =
    document.getElementById("courseProgress");

const progressPercentage =
    document.getElementById("progressPercentage");


async function loadPhysicsOutline() {

    const studentToken =
        localStorage.getItem("studentToken");


    if (!studentToken) {

        console.error(
            "Student token not found."
        );

        loading.hidden = true;
        errorBox.hidden = false;

        errorMessage.textContent =
            "Please log in again.";

        return;
    }


    try {

        const response = await fetch(
            `${API_URL}/api/course-outlines/subject/${SUBJECT_ID}`,
            {
                headers: {
                    "Authorization":
                        `Bearer ${studentToken}`
                }
            }
        );


        const data =
            await response.json();


        console.log(
            "PHYSICS API DATA:",
            data
        );


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Unable to load Physics course outline."
            );

        }


        const outlines =
            data.outlines || [];


        loading.hidden = true;


        renderOutlines(outlines);


    } catch (error) {

        console.error(
            "Physics outline error:",
            error
        );


        loading.hidden = true;

        errorBox.hidden = false;

        errorMessage.textContent =
            error.message;

    }

}



function renderOutlines(outlines) {

    outlineContainer.innerHTML = "";


    topicCount.textContent =
        `${outlines.length} Topics`;


    outlines.forEach(
        (topic, index) => {

            const number =
                String(index + 1)
                    .padStart(2, "0");


            const item =
                document.createElement("a");


            /*
             * COMPLETED
             */

            if (
                Number(topic.completed) === 1
            ) {

                item.href =
                    topic.lesson_id
                        ? `lesson.html?id=${topic.lesson_id}`
                        : "#";

                item.className =
                    "schedule-item active";

            }


            /*
             * LESSON AVAILABLE
             */

            else if (
                topic.lesson_id
            ) {

                item.href =
                    `lesson.html?id=${topic.lesson_id}`;

                item.className =
                    "schedule-item active";

            }


            /*
             * UPCOMING
             */

            else {

                item.href = "#";

                item.className =
                    "schedule-item";

                item.addEventListener(
                    "click",
                    function(event) {

                        event.preventDefault();

                    }
                );

            }


            let status;
            let statusClass;


            if (
                Number(topic.completed) === 1
            ) {

                status =
                    "✓ Completed";

                statusClass =
                    "status completed";

            }

            else if (
                topic.lesson_id
            ) {

                status =
                    "Start →";

                statusClass =
                    "status";

            }

            else {

                status =
                    "Upcoming";

                statusClass =
                    "status upcoming";

            }


            item.innerHTML = `

                <div class="day">

                    <strong>
                        ${number}
                    </strong>

                </div>


                <div class="schedule-subject">

                    <strong>
                        ${escapeHtml(
                            topic.title
                        )}
                    </strong>

                    <span>
                        ${escapeHtml(
                            topic.description ||
                            "Physics topic"
                        )}
                    </span>

                </div>


                <span class="${statusClass}">
                    ${status}
                </span>

            `;


            outlineContainer.appendChild(
                item
            );

        }
    );


    updateProgress(outlines);

}



function updateProgress(outlines) {

    const total =
        outlines.length;


    const completed =
        outlines.filter(
            topic =>
                Number(topic.completed) === 1
        ).length;


    const percentage =
        total === 0
            ? 0
            : Math.round(
                (completed / total) * 100
            );


    progressLabel.textContent =
        `${completed} of ${total} topics completed`;


    progressPercentage.textContent =
        `${percentage}%`;


    courseProgress.style.width =
        `${percentage}%`;

}



function escapeHtml(value) {

    const div =
        document.createElement("div");

    div.textContent =
        value || "";

    return div.innerHTML;

}



loadPhysicsOutline();