// Load environment variables
require("dotenv").config();
const cors = require("cors");
app.use(cors());
app.use(express.json());
// Import modules
const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");

// Create Express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Server Port
const PORT = process.env.PORT || 5000;

// Create MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err);
        return;
    }

    console.log("✅ Connected to MySQL Database");
});

// Home Route
app.get("/", (req, res) => {
    res.send("HireReady Backend is Running!");
});


// =========================
// REGISTER API
// =========================
app.post("/api/register", async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and Password are required"
        });
    }

    try {

        const hashedPassword = await bcrypt.hash(password, 12);

        db.query(
            "INSERT INTO users (email, password_hash) VALUES (?, ?)",
            [email, hashedPassword],
            (err, result) => {

                if (err) {

                    if (err.code === "ER_DUP_ENTRY") {
                        return res.status(400).json({
                            message: "Email already exists"
                        });
                    }

                    console.log(err);

                    return res.status(500).json({
                        message: "Database Error"
                    });
                }

                res.status(201).json({
                    message: "User Registered Successfully"
                });

            }
        );

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});


// =========================
// LOGIN API
// =========================
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and Password are required"
        });
    }

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, results) => {

            if (err) {
                console.log(err);
                return res.status(500).json({ message: "Database Error" });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    message: "Invalid Email or Password"
                });
            }

            const user = results[0];

            try {
                const isMatch = await bcrypt.compare(password, user.password_hash);

                if (!isMatch) {
                    return res.status(401).json({
                        message: "Invalid Email or Password"
                    });
                }

                return res.status(200).json({
                    message: "Login Successful",
                    user: {
                        id: user.id,
                        email: user.email
                    }
                });

            } catch (error) {
                console.log(error);
                return res.status(500).json({ message: "Server Error" });
            }
        }
    );
});


// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});