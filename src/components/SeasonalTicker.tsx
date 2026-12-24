type SeasonalTickerProps = { locale?: "en" | "id" };

export function SeasonalTicker({ locale = "en" }: SeasonalTickerProps) {
  const message =
    locale === "id"
      ? "Selamat Natal 2026 dan Tahun Baru 2027. Semoga damai, sukacita, dan semangat baru menyertai kita dalam berkarya, berinovasi, dan berbagi pengetahuan."
      : "Merry Christmas 2026 and Happy New Year 2027. May this season bring peace, joy, and renewed inspiration to learn, innovate, and make a positive difference.";

  return (
    <aside
      className="holiday-ticker"
      role="region"
      aria-label={locale === "id" ? "Ucapan Natal dan Tahun Baru" : "Christmas and New Year greeting"}
    >
      <p className="sr-only">{message}</p>
      <div className="holiday-ticker__viewport">
        <div className="holiday-ticker__track" aria-hidden="true">
          <span>{message}</span>
          <span className="holiday-ticker__star">✦</span>
          <span>{message}</span>
          <span className="holiday-ticker__star">✦</span>
        </div>
      </div>
    </aside>
  );
}
