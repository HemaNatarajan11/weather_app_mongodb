import React, { useState } from "react";

const Weather = () => {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [temperature, setTemperature] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/weather", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          city,
        }),
      });

      if (!response.ok) {
        throw new Error("Error fetching weather");
      }

      const data = await response.json();

      setTemperature(data.temperature);
      setError("");
    } catch (err) {
      setTemperature(null);
      setError(err.message);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-violet-200 to-purple-300 flex items-center justify-center px-4


"
    >
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          🌤 Weather App
        </h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
        />

        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
        />

        <button
          onClick={getWeather}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg"
        >
          Get Weather
        </button>

        {temperature !== null && (
          <div className="mt-6 p-4 bg-blue-100 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800">
              Temperature in {city}: {temperature} °C
            </h3>
          </div>
        )}

        {error && (
          <div className="mt-4 text-red-600 font-semibold">{error}</div>
        )}
      </div>
    </div>
  );
};

export default Weather;
