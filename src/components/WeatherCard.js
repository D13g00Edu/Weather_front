"use client";

import Image from "next/image";
import styles from "./WeatherCard.module.css";
import { checkIsWarm } from "@/services/weatherUtils";

export default function WeatherCard({ data }) {
  const isWarm = checkIsWarm(data);

  return (
    <div className={styles.card} role="region" aria-label="Información del clima">
      {/* Badge de temperatura */}
      <span className={isWarm ? styles.tempBadgeWarm : styles.tempBadgeCold}>
        {isWarm ? "🌡️ Clima Cálido" : "❄️ Clima Frío"}
      </span>

      {/* Ubicación */}
      <h2 className={styles.location}>{data.city}</h2>
      <p className={styles.subLocation}>
        {data.region}{data.region ? ", " : ""}{data.country}
      </p>

      {/* Ícono del clima */}
      <div className={styles.iconWrapper}>
        <Image
          src={data.conditionIcon}
          alt={data.condition}
          width={96}
          height={96}
          className={styles.conditionIcon}
          unoptimized
        />
      </div>

      <p className={styles.conditionText}>{data.condition}</p>

      {/* Temperatura actual y sensación */}
      <div className={styles.tempSection}>
        <div className={styles.mainTemp}>
          <span className={styles.tempLabel}>Temperatura</span>
          <div style={{ display: "flex", alignItems: "flex-start" }}>
            <span className={styles.tempValue}>{Math.round(data.tempC)}</span>
            <span className={styles.tempUnit}>°C</span>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.feelsLike}>
          <span className={styles.tempLabel}>Sensación</span>
          <span className={styles.feelsLikeValue}>
            {Math.round(data.feelsLikeC)}°C
          </span>
        </div>
      </div>

      {/* Estadísticas adicionales */}
      <div className={styles.statsRow}>
        <div className={styles.statItem}>
          <span className={styles.statIcon}>💧</span>
          <span className={styles.statValue}>{data.humidity}%</span>
          <span className={styles.statLabel}>Humedad</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statIcon}>💨</span>
          <span className={styles.statValue}>{data.windKph} km/h</span>
          <span className={styles.statLabel}>Viento</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statIcon}>{data.isDay ? "☀️" : "🌙"}</span>
          <span className={styles.statValue}>{data.isDay ? "Día" : "Noche"}</span>
          <span className={styles.statLabel}>Momento</span>
        </div>
      </div>
    </div>
  );
}
