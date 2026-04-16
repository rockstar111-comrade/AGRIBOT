// import fetch from "node-fetch";
const KEY = process.env.WEATHER_API_KEY!;

export async function fetchWeather(lat: string, lon: string) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${KEY}`;
  const res = await fetch(url);
  return res.json();
}
