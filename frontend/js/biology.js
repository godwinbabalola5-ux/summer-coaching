const API_URL = "http://localhost:3000";
const SUBJECT_ID = 2;

const outlineContainer = document.getElementById("courseOutline");
const loading = document.getElementById("outlineLoading");
const errorBox = document.getElementById("outlineError");
const errorMessage = document.getElementById("errorMessage");
const topicCount = document.getElementById("topicCount");
const progressLabel = document.getElementById("progressLabel");
const courseProgress = document.getElementById("courseProgress");
const progressPercentage = document.getElementById("progressPercentage");


async function loadBiologyOutline() {
    try {
        // 1. Fetch student token from local storage
        const token = localStorage.getItem("studentToken");

        // 2. Pass authorization header with the fetch request
        const response = await fetch(
            `${API_URL}/api/course-outlines/subject/${SUBJECT_ID}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to load Biology course outline."
            );
        }

        const outlines = data.outlines || [];

        if (loading) loading.hidden = true;

        renderOutlines(outlines);

    } catch (error) {
        console.error("Biology outline error:", error);
        if (loading) loading.hidden = true;
        if (errorBox) errorBox.hidden = false;
        if (errorMessage) errorMessage.textContent = error.message;
    }
}


function renderOutlines(outlines) {
    if (!outlineContainer) return;
    outlineContainer.innerHTML = "";

    if (topicCount) {
        topicCount.textContent = `${outlines.length} Topics`;
    }

    outlines.forEach((topic, index) => {
        const number = String(index + 1).padStart(2, "0");
        const item = document.createElement("a");

        // Check completion status from API
        const isCompleted = 
            topic.completed === true || 
            topic.completed === 1 || 
            topic.completed === "1";

        /* LINK & ITEM CLASS SETTINGS */
        if (topic.lesson_id) {
            item.href = `lesson.html?id=${topic.lesson_id}`;
            item.className = isCompleted 
                ? "schedule-item completed" 
                : "schedule-item active";
        } else {
            item.href = "#";
            item.className = "schedule-item";
            item.addEventListener("click", (event) => event.preventDefault());
        }

        /* STATUS BADGE SETTINGS */
        let status = "Upcoming";
        let statusClass = "status upcoming";

        if (isCompleted) {
            status = "Completed ✓";
            statusClass = "status completed";
        } else if (topic.lesson_id) {
            status = "Start →";
            statusClass = "status available";
        }

        item.innerHTML = `
            <div class="day">
                <strong>${number}</strong>
            </div>

            <div class="schedule-subject">
                <strong>${escapeHtml(topic.title)}</strong>
                <span>
                    ${escapeHtml(topic.description || "Biology topic")}
                </span>
            </div>

            <span class="${statusClass}">
                ${status}
            </span>
        `;

        outlineContainer.appendChild(item);
    });

    updateProgress(outlines);
}


function updateProgress(outlines) {
    const total = outlines.length;

    // Check for boolean or numeric 1
    const completed = outlines.filter(
        topic => 
            topic.completed === true || 
            topic.completed === 1 || 
            topic.completed === "1"
    ).length;

    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    if (progressLabel) {
        progressLabel.textContent = `${completed} of ${total} topics completed`;
    }

    if (progressPercentage) {
        progressPercentage.textContent = `${percentage}%`;
    }

    if (courseProgress) {
        courseProgress.style.width = `${percentage}%`;
    }
}


function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value || "";
    return div.innerHTML;
}


loadBiologyOutline();