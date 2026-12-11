const equipment = {
  sensors: [
    {
      asin: "B01N9BA0O4",
      name: "HiLetgo DHT22 / AM2302",
      id: "Modul suhu dan kelembapan untuk GPIO21 pada wiring praktikum.",
      en: "Temperature and humidity module for GPIO21 in the lab wiring.",
    },
    {
      asin: "B00M0F29OS",
      name: "HiLetgo BH1750 / GY-302",
      id: "Modul I²C untuk pengukuran lux. Periksa dukungan suplai dan logika 3,3 V pada varian yang dijual.",
      en: "I²C module for measuring lux. Check 3.3 V supply and logic compatibility for the variant on sale.",
    },
  ],
  hydroponics: [
    {
      asin: "B01ENFOIKA",
      name: "Apera Instruments PC60",
      id: "Meter genggam pH dan EC untuk pemeriksaan larutan nutrisi. Kalibrasikan sebelum mengukur.",
      en: "Handheld pH and EC meter for spot-checking nutrient solution. Calibrate before measuring.",
    },
  ],
} as const;

export function AmazonEquipmentLinks({
  group,
  locale = "id",
}: {
  group: keyof typeof equipment;
  locale?: "id" | "en";
}) {
  const english = locale === "en";

  return (
    <section className="my-6 rounded-xl border border-[var(--line)] bg-white p-5 text-muted">
      <h3 className="font-semibold text-forest-deep">
        {english ? "Optional equipment" : "Peralatan opsional"}
      </h3>
      <p className="mt-2 text-sm">
        {english
          ? "Affiliate links. TobaFarm may earn a commission from qualifying purchases."
          : "Tautan afiliasi. TobaFarm dapat menerima komisi dari pembelian yang memenuhi syarat."}
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
        {equipment[group].map((product) => (
          <li key={product.asin}>
            <a
              className="font-semibold text-teal-deep underline"
              href={`https://www.amazon.com/dp/${product.asin}?tag=tobasmartfarm-20`}
              rel="sponsored nofollow noopener"
              target="_blank"
            >
              {product.name} · Amazon
            </a>
            {" — "}{product[locale]}
          </li>
        ))}
      </ul>
    </section>
  );
}
