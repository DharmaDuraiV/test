const express = require("express");
const path = require("node:path");
const cors = require("cors");
const productRoute = require("./routes/product.route");

const app = express();

app.use(cors());
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// app.use("/api/v1/products",)
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/sharmi").then(() => {
  console.log("connected to mongodb server");
});

app.use("/api/v1/products", productRoute);

module.exports = app;
