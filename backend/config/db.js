const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
    host: "mysql.railway.internal",
    port: 3306,
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "railway",

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

db.getConnection()
    .then(connection => {
        console.log("✅ MySQL database connected successfully");
        connection.release();
    })
    .catch(error => {
        console.error("❌ MySQL connection failed:", error);
    });

module.exports = db;