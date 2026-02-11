const express = require("express");
const axios = require("axios");
const Weather = require("../models/Weather");

const router = express.Router();

const API_KEY = "26b05fc0bc705888fbed5af09a07cc7b";

router.post("/", async (req, res) => {
  const { name, city } = req.body;

  if (!city) {
    return res.status(400).json({ error: "City is required" });
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    );

    const temperature = response.data.main.temp;

    const newWeather = new Weather({
      name,
      city,
      temperature,
    });

    await newWeather.save();

    res.json(newWeather);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Error fetching weather" });
  }
});

module.exports = router;
