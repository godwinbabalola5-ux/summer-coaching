const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        console.log("🔎 REGISTER DB CONFIG:", {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    database: process.env.DB_NAME
});

        if (!fullName || !email || !password) {
            return res.status(400).json({
                message: "Full name, email and password are required."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters."
            });
        }

        const [existingUser] = await db.execute(
            "SELECT id FROM students WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await db.execute(
            `INSERT INTO students 
            (full_name, email, password)
            VALUES (?, ?, ?)`,
            [fullName, email, hashedPassword]
        );

        const token = jwt.sign(
            {
                id: result.insertId,
                email: email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.status(201).json({
            message: "Registration successful.",
            token,
            student: {
                id: result.insertId,
                fullName,
                email
            }
        });

    } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
        message: "Server error during registration.",
        error: error.message,
        code: error.code,
        details: error.errors?.map(err => ({
            code: err.code,
            message: err.message,
            address: err.address,
            port: err.port
        }))
    });
}
};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const [students] = await db.execute(
            "SELECT * FROM students WHERE email = ?",
            [email]
        );

        if (students.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const student = students[0];

        const passwordMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const token = jwt.sign(
            {
                id: student.id,
                email: student.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.json({
            message: "Login successful.",
            token,
            student: {
                id: student.id,
                fullName: student.full_name,
                email: student.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Server error during login."
        });
    }
};


module.exports = {
    register,
    login
};