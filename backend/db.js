// db.js
import mysql from "mysql2/promise";

export const db = mysql.createPool({
    host: process.env.MYSQL_HOST || "localhost",
    user: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || "",
    database: process.env.MYSQL_DATABASE || "test",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// Optional: test connection at startup
(async () => {
    try {
        const connection = await db.getConnection();
        console.log("✅ MySQL connected");
        connection.release();
    } catch (err) {
        console.error("❌ MySQL connection failed:", err.message);
    }
})();
