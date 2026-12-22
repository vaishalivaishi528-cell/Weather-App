import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = process.env.REACT_APP_WEATHER_API_KEY;

  const fetchWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError("");

    // Dynamic API URL using template literals
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city.trim()
    )}&appid=${apiKey}&units=metric`;

    try {
      const response = await axios.get(apiUrl);
      setWeatherData(response.data);
    } catch (err) {
      setWeatherData(null);
      if (err.response && err.response.status === 404) {
        setError(`City "${city}" not found. Please check the spelling and try again.`);
      } else if (err.response && err.response.status === 401) {
        setError("Invalid API key. Check your .env file and ensure your key is active.");
      } else {
        setError("Unable to fetch weather data right now. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 sm:p-8 text-slate-800">
      {/* Search Form */}
      <form onSubmit={fetchWeather} className="flex flex-col sm:flex-row gap-3 mb-6">
        <label htmlFor="city-input" className="sr-only">
          Enter city name
        </label>
        <input
          id="city-input"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name (e.g., Chennai)"
          className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-700"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white font-semibold rounded-lg transition-colors cursor-pointer"
        >
          {loading ? "Searching..." : "Get Report"}
        </button>
      </form>

      {/* Error Message Display */}
      {error && (
        <div
          role="alert"
          className="p-3.5 mb-4 text-sm text-red-700 bg-red-100 border border-red-300 rounded-lg"
        >
          {error}
        </div>
      )}

      {/* Weather Report Display */}
      {weatherData && (
        <article className="text-center space-y-6 animate-fadeIn">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {weatherData.name}, {weatherData.sys.country}
            </h2>
            <p className="text-slate-500 capitalize mt-1">
              {weatherData.weather[0].description}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt={weatherData.weather[0].description}
              className="w-20 h-20"
            />
            <p className="text-5xl font-extrabold text-sky-600">
              {Math.round(weatherData.main.temp)}°C
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Feels like {Math.round(weatherData.main.feels_like)}°C
            </p>
          </div>

          {/* Responsive Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200 text-sm">
            <div className="bg-slate-100 p-3 rounded-xl">
              <span className="block text-slate-500">Weather</span>
              <span className="font-semibold text-slate-800">
                {weatherData.weather[0].main}
              </span>
            </div>
            <div className="bg-slate-100 p-3 rounded-xl">
              <span className="block text-slate-500">Humidity</span>
              <span className="font-semibold text-slate-800">
                {weatherData.main.humidity}%
              </span>
            </div>
            <div className="bg-slate-100 p-3 rounded-xl col-span-2 sm:col-span-1">
              <span className="block text-slate-500">Wind Speed</span>
              <span className="font-semibold text-slate-800">
                {weatherData.wind.speed} m/s
              </span>
            </div>
          </div>
        </article>
      )}
    </section>
  );
};

export default Weather;