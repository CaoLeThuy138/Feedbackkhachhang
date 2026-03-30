require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let db;

const connectDB = () => {
  db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  db.connect(err => {
    if (err) {
      console.log("Chưa có DB, thử lại...");
      setTimeout(connectDB, 2000);
    } else {
      console.log("DB connected");
    }
  });
};

connectDB();

app.get("/", (req, res) => {
  res.send("API Feedback đang chạy");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/about", (req, res) => {
  res.json({
    name: "Cao Lệ Thủy",
    studentId: "2251220243",
    class: "22CT2"
  });
});

app.post("/feedback", (req, res) => {
  const { name, message } = req.body;

  const sql = "INSERT INTO feedbacks (name, message) VALUES (?, ?)";

  db.query(sql, [name, message], (err) => {
    if (err) return res.status(500).send(err);

    res.json({ message: "Gửi feedback thành công" });
  });
});

app.get("/feedback", (req, res) => {
  db.query("SELECT * FROM feedbacks", (err, result) => {
    if (err) return res.status(500).send(err);

    res.json(result);
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server chạy ở port ${process.env.PORT}`);
});