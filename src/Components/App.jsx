import React from "react";
import Weather from "./Weather";

function App() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-800 text-white">
      <header className="py-6 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Weather Report
        </h1>
        <p className="text-sky-100 text-sm sm:text-base mt-1">
          Check real-time weather conditions for any city worldwide
        </p>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-6">
        <Weather />
      </main>

      <footer className="py-4 text-center text-xs text-sky-200">
        Powered by OpenWeatherMap API
      </footer>
    </div>
  );
}

export default App;
