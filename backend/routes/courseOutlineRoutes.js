const express = require("express");

const router = express.Router();

const {
    getCourseOutline
} = require("../controllers/courseOutlineController");

const verifyToken =
    require("../middleware/authMiddleware");


router.get(
    "/subject/:subjectId",
    verifyToken,
    getCourseOutline
);


module.exports = router;