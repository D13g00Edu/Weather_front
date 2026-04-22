"use client";

import { useState, useCallback } from "react";
import styles from "./page.module.css";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import LoginButton from "@/components/LoginButton";
import BackgroundParticles from "@/components/BackgroundParticles";
import { checkIsWarm } from "@/services/weatherUtils";

export default function HomePage() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState("default"); // "default" | "warm" | "cold"

  const handleSearch = useCallback(async (location) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const res = await fetch(`/api/weather?location=${encodeURIComponent(location)}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Error desconocido.");

      setWeatherData(data);
      setTheme(checkIsWarm(data) ? "warm" : "cold");
    } catch (err) {
      setError(err.message);
      setTheme("default");
    } finally {
      setLoading(false);
    }
  }, []);

  const themeClass = theme === "warm" ? "theme-warm" : theme === "cold" ? "theme-cold" : "theme-default";

  return (
    <main className={`${styles.pageWrapper} ${themeClass}`} id="main-content">
      <BackgroundParticles theme={theme} />

      <div className={styles.content}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', maxWidth: '520px' }}>
          <LoginButton />
        </div>

        <header className={styles.header}>
          <h1 className={styles.appTitle}>
            {theme === "warm" ? "☀️" : theme === "cold" ? "🌨️" : "🌍"} WeatherVibe
          </h1>
          <p className={styles.appSubtitle}>Clima en tiempo real para cualquier lugar del mundo</p>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && (
          <div className={styles.errorBox} role="alert">
            ⚠️ {error}
          </div>
        )}

        {weatherData && !loading && <WeatherCard data={weatherData} />}

        {!weatherData && !loading && !error && (
          <div>
            <div className={styles.placeholder}>🌐</div>
            <p className={styles.placeholderText}>Escribe una ciudad para ver el clima</p>
          </div>
        )}

        {loading && <div className={styles.placeholder} aria-live="polite">⏳</div>}
      </div>

      <footer className={styles.footer}>
        Powered by WeatherAPI · WeatherVibe 2026
      </footer>
    </main>
  );
}
