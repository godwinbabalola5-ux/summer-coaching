const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        message.textContent = "Creating your account...";

        try {
            const response = await fetch(
                "http://localhost:3000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        fullName,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                message.textContent = data.message || "Registration failed.";
                return;
            }

            localStorage.setItem("studentToken", data.token);
            localStorage.setItem("studentName", data.student.fullName);
            localStorage.setItem("studentEmail", data.student.email);

            message.textContent = "Account created successfully! 🎉";

            setTimeout(() => {
                window.location.href = "pages/dashboard.html";
            }, 800);

        } catch (error) {
            console.error("Registration error:", error);

            message.textContent =
                "Unable to connect to the server. Make sure the backend is running.";
        }
    });
}const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        const message =
            document.getElementById("loginMessage");

        message.textContent = "Logging you in...";

        try {

            const response = await fetch(
                "http://localhost:3000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                message.textContent =
                    data.message || "Login failed.";

                return;
            }

            localStorage.setItem(
                "studentToken",
                data.token
            );

            localStorage.setItem(
                "studentName",
                data.student.fullName
            );

            localStorage.setItem(
                "studentEmail",
                data.student.email
            );

            message.textContent =
                "Login successful! 🎉";

            setTimeout(() => {
                window.location.href =
                    "pages/dashboard.html";
            }, 700);

        } catch (error) {

            console.error("Login error:", error);

            message.textContent =
                "Unable to connect to the server.";
        }
    });
}