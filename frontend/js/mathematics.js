const API_URL = "http://localhost:3000";

const outlineList =
    document.getElementById("outlineList");


async function loadCourseOutline() {

    try {

        const response = await fetch(
            `${API_URL}/api/course-outlines?subject_id=1`
        );

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.message ||
                "Unable to load course outline."
            );

        }


        const outlines =
            data.outlines || data.courseOutlines || [];


        if (!outlines.length) {

            outlineList.innerHTML = `
                <div class="outline-empty">
                    <h3>No topics available yet.</h3>

                    <p>
                        Course topics will appear here
                        when they are added.
                    </p>
                </div>
            `;

            return;
        }


        outlineList.innerHTML = "";


        outlines.forEach((outline, index) => {

            const item =
                document.createElement("a");

            item.className =
                "outline-item";

            item.href =
                `lesson.html?outline_id=${outline.id}`;

            item.innerHTML = `

                <div class="outline-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <div class="outline-content">

                    <span>
                        TOPIC ${index + 1}
                    </span>

                    <h3>
                        ${outline.title}
                    </h3>

                    ${
                        outline.description
                            ? `<p>${outline.description}</p>`
                            : ""
                    }

                </div>

                <div class="outline-arrow">
                    →
                </div>

            `;


            outlineList.appendChild(item);

        });


    } catch (error) {

        console.error(
            "Course outline error:",
            error
        );


        outlineList.innerHTML = `

            <div class="outline-empty">

                <h3>
                    We couldn't load the course outline.
                </h3>

                <p>
                    ${error.message}
                </p>

            </div>

        `;

    }

}


loadCourseOutline();