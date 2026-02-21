const express = require("express");
const db = require("./db");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

/* Add Member */
app.post("/addMember", (req, res) => {
  const { name, email, phone } = req.body;
  const sql = "INSERT INTO members (name, email, phone) VALUES (?, ?, ?)";

  db.query(sql, [name, email, phone], (err) => {
    if (err) return res.send("Error adding member");
    res.send("Member Added Successfully");
  });
});

/* Add Book */
app.post("/addBook", (req, res) => {
  const { title, author, copies } = req.body;
  const sql = "INSERT INTO books (title, author, available_copies) VALUES (?, ?, ?)";

  db.query(sql, [title, author, copies], (err) => {
    if (err) return res.send("Error adding book");
    res.send("Book Added Successfully");
  });
});

/* Issue Book */
app.post("/issueBook", (req, res) => {
  const { member_id, book_id, issue_date, return_date } = req.body;
  const sql = "INSERT INTO issued_books (member_id, book_id, issue_date, return_date) VALUES (?, ?, ?, ?)";

  db.query(sql, [member_id, book_id, issue_date, return_date], (err) => {
    if (err) return res.send("Error issuing book");
    res.send("Book Issued Successfully");
  });
});

/* View Issued Books */
app.get("/issued", (req, res) => {
  const sql = `
    SELECT members.name, books.title, issued_books.issue_date, issued_books.return_date
    FROM issued_books
    JOIN members ON issued_books.member_id = members.member_id
    JOIN books ON issued_books.book_id = books.book_id
  `;

  db.query(sql, (err, result) => {
    if (err) return res.send("Error fetching data");
    res.json(result);
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running on port " + (process.env.PORT || 3000));
});