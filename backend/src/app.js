const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/student.routes");

const markRoutes = require("./routes/mark.routes");

const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Student Management API Running",
  });
});

app.use("/api/students", studentRoutes);
app.use("/api/marks", markRoutes);

module.exports = app;
