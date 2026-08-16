const express = require("express");
const cors = require("cors");
require("dotenv").config();


// =========================================
// ROUTES
// =========================================

const authRoutes =
    require("./routes/authRoutes");

const lessonRoutes =
    require("./routes/lessonRoutes");

const courseOutlineRoutes =
    require("./routes/courseOutlineRoutes");

const progressRoutes =
    require("./routes/progressRoutes");

const assessmentRoutes =
    require("./routes/assessmentRoutes");

const scheduleRoutes =
    require("./routes/scheduleRoutes");


// =========================================
// APP
// =========================================

const app = express();


// =========================================
// MIDDLEWARE
// =========================================

app.use(cors());

app.use(express.json());


// =========================================
// API ROUTES
// =========================================

app.use(
    "/api/auth",
    authRoutes
);


app.use(
    "/api/lessons",
    lessonRoutes
);


app.use(
    "/api/course-outlines",
    courseOutlineRoutes
);


app.use(
    "/api/progress",
    progressRoutes
);


app.use(
    "/api/assessments",
    assessmentRoutes
);


app.use(
    "/api/schedule",
    scheduleRoutes
);


// =========================================
// API HOME
// =========================================

app.get(
    "/",
    (req, res) => {

        res.json({
            success: true,
            message:
                "Summer Coaching API is running"
        });

    }
);


// =========================================
// 404 HANDLER
// =========================================

app.use(
    (req, res) => {

        res.status(404).json({

            success: false,

            message:
                `Route not found: ${req.method} ${req.originalUrl}`

        });

    }
);


// =========================================
// SERVER
// =========================================

const PORT =
    process.env.PORT || 3000;


app.listen(
    PORT,
    () => {

        console.log(
            `Server running on http://localhost:${PORT}`
        );

    }
);