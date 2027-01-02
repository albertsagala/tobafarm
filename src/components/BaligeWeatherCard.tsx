"use client";

import { useEffect, useState } from "react";
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSun, Sun } from "lucide-react";

type DayForecast = { date: string; high: number; code: number };
type OpenMeteoResponse = { daily?: { time?: string[]; temperature_2m_max?: number[]; weather_code?: number[] } };

const forecastUrl = "https://api.open-meteo.com/v1/forecast?latitude=2.3335&longitude=99.06676&daily=weather_code,temperature_2m_max&timezone=Asia%2FJakarta&forecast_days=5";

function getDays(raw: OpenMeteoResponse): DayForecast[] {
  const daily = raw.daily;
  if (!daily?.time || !daily.temperature_2m_max || !daily.weather_code) return [];
  return daily.time.flatMap((date, index) => {
    const high = daily.temperature_2m_max?.[index];
    const code = daily.weather_code?.[index];
    return Number.isFinite(high) && Number.isFinite(code)
      ? [{ date, high: Math.round(high as number), code: code as number }]
      : [];
  }).slice(0, 5);
}

function WeatherIcon({ code }: { code: number }) {
  const className = "h-7 w-7 text-sky-600";
  if (code === 0) return <Sun className="h-7 w-7 text-amber-500" aria-hidden />;
  if (code === 1 || code === 2) return <CloudSun className={className} aria-hidden />;
  if (code === 3) return <Cloud className={className} aria-hidden />;
  if (code === 45 || code === 48) return <CloudFog className={className} aria-hidden />;
  if (code >= 51 && code <= 57) return <CloudDrizzle className={className} aria-hidden />;
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return <CloudRain className={className} aria-hidden />;
  if (code >= 95) return <CloudLightning className={className} aria-hidden />;
  return <CloudSun className={className} aria-hidden />;
}

export function BaligeWeatherCard({ locale = "en" }: { locale?: "en" | "id" }) {
  const id = locale === "id";
  const [days, setDays] = useState<DayForecast[]>([]);
  const [greeting, setGreeting] = useState(id ? "Selamat pagi" : "Good morning");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const hour = Number(new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta", hour: "numeric", hour12: false
    }).format(new Date()));
    setGreeting(id ? (hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 18 ? "Selamat sore" : "Selamat malam")
      : (hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"));
  }, [id]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(forecastUrl, {
          cache: "no-store",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)])
        });
        if (!response.ok) throw new Error("Forecast unavailable");
        const next = getDays(await response.json() as OpenMeteoResponse);
        if (next.length !== 5) throw new Error("Incomplete five-day forecast");
        if (active) {
          setDays(next);
          setStatus("ready");
        }
      } catch {
        if (active && !controller.signal.aborted) setStatus("error");
      }
    }
    void load();
    return () => { active = false; controller.abort(); };
  }, []);

  const lang = id ? "id-ID" : "en-GB";
  return (
    <section className="bg-cream-soft px-5 pb-5 pt-6 md:px-8" aria-label={id ? "Prakiraan cuaca Balige lima hari" : "Balige five-day weather forecast"}>
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2rem] border border-[var(--line)] bg-white px-6 py-5 shadow-sm md:px-8 md:py-6">
          <h2 className="font-display text-2xl tracking-tight text-[#292929] md:text-3xl">{greeting}</h2>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="shrink-0">
              <p className="font-semibold text-[#303030]">Balige</p>
              <p className="text-sm text-muted">{id ? "Prakiraan 5 hari" : "5-day forecast"}</p>
            </div>
            {status === "ready" ? (
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 overflow-x-auto pb-1 sm:max-w-[620px] sm:gap-5">
                {days.map((day, index) => (
                  <div key={day.date} className="flex min-w-[48px] flex-col items-center gap-1 text-center">
                    <WeatherIcon code={day.code} />
                    <span className="text-sm font-medium tabular-nums text-[#303030]">{day.high}°</span>
                    <span className="text-[10px] text-muted">{index === 0 ? (id ? "Hari ini" : "Today") : new Date(day.date + "T12:00:00+07:00").toLocaleDateString(lang, { timeZone: "Asia/Jakarta", weekday: "short" })}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p role="status" className="text-sm text-muted">
                {status === "loading"
                  ? (id ? "Memuat prakiraan cuaca…" : "Loading weather forecast…")
                  : (id ? "Prakiraan cuaca sementara tidak tersedia." : "Weather forecast is temporarily unavailable.")}
              </p>
            )}
          </div>
          <p className="mt-3 text-[11px] text-muted">
            {id ? "Sumber: Open-Meteo · Suhu maksimum harian." : "Source: Open-Meteo · Daily maximum temperature."}
          </p>
        </div>
      </div>
    </section>
  );
}
