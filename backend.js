const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const API_KEY = "YOUR_API_KEY";

app.get("/weather/:city", async (req, res) => {
  try {
    const city = req.params.city;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await axios.get(url);
    res.json(response.data);
  } catch {
    res.status(404).json({ error: "City not found" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
