const express = require("express");
const path = require("path");
const connectDB = require("./config/db");

const indexRoutes = require("./routes/index.routes");
const scanRoutes = require("./routes/scan.routes");

const app = express();

// DB Connection
connectDB();

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", indexRoutes);
app.use("/scan", scanRoutes);

module.exports = app;
