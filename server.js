const express = require("express");
const path = require("path");
const bcrypt = require("bcryptjs");
const db = require("./db");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Open the existing frontend through the backend
app.use(express.static(path.join(__dirname, "..")));

// Home route
app.get("/api/students", (req, res) => {
  db.query("SELECT id, name, email FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Student Registration
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
            "INSERT INTO students (name, email, password) VALUES (?, ?, ?)",
            [name, email, hashedPassword],
            (err, result) => {
                if (err) {
                    return res.status(400).json({
                        message: "Email already exists or registration failed"
                    });
                }

                res.json({
                    message: "Student registered successfully",
                    studentId: result.insertId
                });
            }
        );
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// Student Login
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM students WHERE email = ?",
        [email],
        async (err, results) => {
            if (err) {
                return res.status(500).json({ message: "Database error" });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    message: "Student not found"
                });
            }

            const student = results[0];
            const validPassword = await bcrypt.compare(
                password,
                student.password
            );

            if (!validPassword) {
                return res.status(401).json({
                    message: "Invalid password"
                });
            }

            res.json({
                message: "Login successful",
                studentId: student.id,
                name: student.name,
                email: student.email
            });
        }
    );
});

// Get All Courses
app.get("/api/courses", (req, res) => {
    db.query("SELECT * FROM courses", (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Error loading courses" });
        }

        res.json(results);
    });
});

// Enroll in a Course
app.post("/api/enroll", (req, res) => {
    const { studentId, courseId } = req.body;

    db.query(
        "INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)",
        [studentId, courseId],
        (err, result) => {
            if (err) {
                return res.status(400).json({
                    message: "Enrollment failed or already enrolled"
                });
            }

            res.json({
                message: "Course enrollment successful"
            });
        }
    );
});

// Get Study Materials
app.get("/api/materials", (req, res) => {
    db.query("SELECT * FROM materials", (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error loading materials"
            });
        }

        res.json(results);
    });
});

// Save Quiz Score
app.post("/api/quiz-score", (req, res) => {
    const { studentId, score, total } = req.body;

    db.query(
        "INSERT INTO quiz_scores (student_id, score, total) VALUES (?, ?, ?)",
        [studentId, score, total],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Could not save quiz score"
                });
            }

            res.json({
                message: "Quiz score saved successfully",
                score: score,
                total: total
            });
        }
    );
});

// Student Dashboard
app.get("/api/dashboard/:studentId", (req, res) => {
    const studentId = req.params.studentId;

    const query = `
        SELECT
            (SELECT COUNT(*) FROM enrollments
             WHERE student_id = ?) AS totalCourses,
            (SELECT MAX(score) FROM quiz_scores
             WHERE student_id = ?) AS latestScore
    `;

    db.query(query, [studentId, studentId], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Dashboard loading failed"
            });
        }

        res.json(results[0]);
    });
});

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`SmartLearn AI running at http://localhost:${PORT}`);
});