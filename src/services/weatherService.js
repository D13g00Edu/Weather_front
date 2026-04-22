// src/services/weatherService.js

const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = "http://api.weatherapi.com/v1";

export async function getCurrentWeather(location) {
  if (!API_KEY) {
    throw new Error(
      "WEATHER_API_KEY is not defined. Please check your .env.local file."
    );
  }

  const url = `${BASE_URL}/current.json?key=${API_KEY}&q=${encodeURIComponent(
    location
  )}&lang=es`;

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error(`No se encontró "${location}". Intenta con otra ciudad.`);
    }
    throw new Error(`Error de la API: ${response.status}`);
  }

  const data = await response.json();

  return {
    city: data.location.name,
    country: data.location.country,
    region: data.location.region,
    tempC: data.current.temp_c,
    feelsLikeC: data.current.feelslike_c,
    condition: data.current.condition.text,
    conditionIcon: `https:${data.current.condition.icon}`,
    humidity: data.current.humidity,
    windKph: data.current.wind_kph,
    isDay: data.current.is_day,
  };
}
