"use client";

import { useEffect, useState } from "react";
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSun, Sun } from "lucide-react";

type ForecastPoint = {
  utc_datetime: string;
  t: number;
  weather_desc?: string;
  weather_desc_en?: string;
};
type DayForecast = { date: string; high: number; description: string };

const bmkgUrl = "https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=12.12.01.1034";
const toDate = (value: string) => new Date(value.replace(" ", "T").replace(/Z$/, "") + "Z");

function getDays(raw: unknown): DayForecast[] {
  const payload = raw as { data?: { cuaca?: ForecastPoint[][] }[] };
  const points = (payload?.data?.[0]?.cuaca ?? []).flat().filter(
    p => Number.isFinite(p.t) && !!p.utc_datetime && Number.isFinite(toDate(p.utc_datetime).getTime())
  );
  const groups = new Map<string, ForecastPoint[]>();
  for (const point of points) {
    const key = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(toDate(point.utc_datetime));
    const list = groups.get(key) ?? [];
    list.push(point);
    groups.set(key, list);
  }
  return [...groups.entries()].slice(0, 5).map(([date, rows]) => {
    const descriptions = rows.map(p => p.weather_desc_en || p.weather_desc || "").filter(Boolean);
    const counts = new Map<string, number>();
    for (const description of descriptions) counts.set(description, (counts.get(description) ?? 0) + 1);
    const description = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Forecast";
    return { date, high: Math.round(Math.max(...rows.map(p => p.t))), description };
  });
}

function WeatherIcon({ description }: { description: string }) {
  const d = description.toLowerCase();
  const className = "h-7 w-7 text-sky-600";
  if (/thunder|lightning|storm|petir/.test(d)) return <CloudLightning className={className} aria-hidden />;
  if (/heavy rain|moderate rain|rain|hujan/.test(d)) return <CloudRain className={className} aria-hidden />;
  if (/drizzle|gerimis/.test(d)) return <CloudDrizzle className={className} aria-hidden />;
  if (/fog|mist|kabut/.test(d)) return <CloudFog className={className} aria-hidden />;
  if (/cloudy|overcast|berawan tebal/.test(d)) return <Cloud className={className} aria-hidden />;
  if (/partly|mostly cloudy|awan/.test(d)) return <CloudSun className={className} aria-hidden />;
  return <Sun className="h-7 w-7 text-amber-500" aria-hidden />;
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
      for (const url of ["/api/toba-weather", bmkgUrl]) {
        try {
          const response = await fetch(url, {
            cache: "no-store",
            signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)])
          });
          if (!response.ok) continue;
          const next = getDays(await response.json());
          if (next.length && active) {
            setDays(next);
            setStatus("ready");
            return;
          }
        } catch {
          if (controller.signal.aborted) return;
        }
      }
      if (active) setStatus("error");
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
              <p className="font-semibold text-[#303030]">{id ? "Balige" : "Balige"}</p>
              <p className="text-sm text-muted">{id ? "Prakiraan 5 hari" : "5-day forecast"}</p>
            </div>
            {status === "ready" ? (
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 overflow-x-auto pb-1 sm:max-w-[620px] sm:gap-5">
                {days.map((day, index) => (
                  <div key={day.date} className="flex min-w-[48px] flex-col items-center gap-1 text-center">
                    <WeatherIcon description={day.description} />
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
          <p className="mt-3 text-[11px] text-muted">{id ? "Sumber: BMKG · Suhu maksimum harian dari prakiraan 3-jam." : "Source: BMKG · Daily maximum from three-hour forecast slots."}</p>
        </div>
      </div>
    </section>
  );
}
