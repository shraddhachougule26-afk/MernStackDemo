const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const db = require("./config/db");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Check database connection
app.get("/", (req, res) => {
    res.send("Course Management System API is running");
});