const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/weatherDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const weatherRoutes = require("./routes/weatherRoutes");
app.use("/api/weather", weatherRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
