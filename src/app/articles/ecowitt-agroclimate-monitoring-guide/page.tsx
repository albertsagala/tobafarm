import type { Metadata } from "next";
import Link from "next/link";

const canonical = "/articles/ecowitt-agroclimate-monitoring-guide/";
export const metadata: Metadata = {
  title: "Building an Agroclimate Monitoring System with Ecowitt | TobaFarm",
  description: "A practical guide to weather sensors, gateway setup, data ingestion, VPD, rainfall monitoring, and the TobaFarm Agroclimate dashboard.",
  alternates: { canonical },
  openGraph: { title: "Building an Agroclimate Monitoring System with Ecowitt", description: "A step-by-step IoT agroclimate monitoring tutorial.", publishedTime: "2026-12-20" }
};
const products = [
  {name:"Ecowitt WS90 WittBoy weather sensor", query:"Ecowitt+WS90+WittBoy", detail:"Integrated outdoor weather sensing; confirm regional frequency and gateway compatibility."},
  {name:"Ecowitt GW2000 gateway", query:"Ecowitt+GW2000", detail:"Network gateway; check compatibility with your selected sensor."},
  {name:"Ecowitt WH40 rain gauge (optional)", query:"Ecowitt+WH40", detail:"Optional additional rainfall sensor; not required for every setup."},
  {name:"Ecowitt WH51 soil moisture sensor (optional)", query:"Ecowitt+WH51", detail:"Optional extension for soil-moisture monitoring."}
];
const affiliate = (query:string) => `https://www.amazon.com/s?k=${query}&tag=tobasmartfarm-20`;
export default function Page() {
  return <main className="mx-auto max-w-3xl px-5 py-12 leading-relaxed">
    <p className="text-sm uppercase tracking-wide text-emerald-700">TobaFarm Insights · IoT & Precision Agriculture</p>
    <h1 className="mt-3 text-4xl font-bold tracking-tight">Building a Real-Time Agroclimate Monitoring System with Ecowitt</h1>
    <p className="mt-5 text-lg">A practical, reproducible workflow from field sensors to an agricultural climate dashboard.</p>
    <p className="mt-4 text-sm">Published December 20, 2026 · Equipment examples are not a verified inventory of the deployed TobaFarm station.</p>
    <article className="prose prose-slate mt-10 max-w-none">
      <h2>1. Start with the agricultural questions</h2>
      <p>Before purchasing sensors, decide which decisions the measurements should support: rainfall monitoring, planting windows, heat exposure, or irrigation planning. Record temperature (°C), relative humidity (%), rainfall accumulation (mm), rainfall rate (mm/h), wind and solar radiation where supported.</p>
      <h2>2. Choose compatible equipment</h2>
      <p>A typical Ecowitt architecture consists of an outdoor sensor, a compatible network gateway, reliable power and connectivity, and a server or cloud endpoint. Verify radio frequency, supported sensor models, mounting accessories and regional availability before purchasing.</p>
      <ul>{products.map(p=><li key={p.name}><strong>{p.name}:</strong> {p.detail} <a href={affiliate(p.query)} target="_blank" rel="sponsored nofollow noopener noreferrer">Find on Amazon</a>.</li>)}</ul>
      <p className="text-sm"><strong>Affiliate disclosure:</strong> As an Amazon Associate, TobaFarm may earn from qualifying purchases made through eligible links, at no additional cost to you.</p>
      <h2>3. Install the weather station</h2>
      <p>Mount the sensor in an unobstructed location, away from walls, roofs and heat exhausts. Follow the manufacturer's instructions for height, orientation, leveling and rain-sensing requirements. Document the coordinates, mounting height, installation date and nearby obstructions for future interpretation.</p>
      <h2>4. Pair the sensor and configure the gateway</h2>
      <ol><li>Power the gateway and connect it to the local network.</li><li>Pair the compatible outdoor sensor according to the Ecowitt setup instructions.</li><li>Confirm that temperature, humidity, rain and other available channels update.</li><li>Set the correct time zone and measurement units.</li><li>Check connectivity after restarting the gateway.</li></ol>
      <h2>5. Connect Ecowitt measurements to your backend</h2>
      <p>Ecowitt installations may support cloud API retrieval or custom server upload, depending on the gateway and configuration. Choose one ingestion method, consult the current vendor documentation, and keep API keys and credentials server-side. Do not embed secrets in browser JavaScript.</p>
      <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-white"><code>{`Sensor → Ecowitt gateway → API or custom upload
       → Server-side validation and normalization
       → Dashboard / time-series storage`}</code></pre>
      <p>Store the source timestamp, ingestion timestamp, sensor identity, measurement units and data-quality status. Convert units explicitly; reject implausible values and distinguish missing measurements from zero rainfall.</p>
      <h2>6. Calculate meaningful agroclimate indicators</h2>
      <p>Rainfall accumulation (mm) describes the amount collected over a period, whereas rainfall intensity (mm/h) describes its rate. They must not be used interchangeably. Vapor pressure deficit (VPD) can be estimated from air temperature T in °C and relative humidity RH in percent:</p>
      <pre className="overflow-x-auto rounded-lg bg-slate-100 p-4 text-sm"><code>{`es = 0.6108 × exp(17.27 × T / (T + 237.3))  [kPa]
VPD = es × (1 − RH / 100)                  [kPa]`}</code></pre>
      <p>This is an air-VPD estimate; leaf VPD requires leaf-temperature information. Label observed measurements, calculated indicators and external forecasts separately.</p>
      <h2>7. Visualize the measurements and check reliability</h2>
      <p>Show current values, last-update time, rainfall history and clear units. Indicate stale or unavailable readings rather than presenting cached measurements as live. Test network loss, time-zone conversion, sensor dropouts, rainfall resets and mobile layouts. Compare readings with a trustworthy reference before making research-grade accuracy claims.</p>
      <h2>8. See an applied example: TobaFarm Agroclimate</h2>
      <p>The TobaFarm ecosystem brings environmental monitoring and planting-calendar information into a web application. Explore the live platform to see how agroclimate information can support practical farming decisions.</p>
      <p><a href="https://kalendertanam.tobasmartfarming.com" target="_blank" rel="noopener noreferrer">Open TobaFarm Agroclimate / Kalender Tanam</a></p>
      <h2>9. Troubleshooting checklist</h2>
      <ul><li><strong>No sensor readings:</strong> check batteries, pairing, radio frequency, range and gateway connectivity.</li><li><strong>Wrong rainfall figures:</strong> inspect the distinction between accumulated rain and rain rate, units and reset times.</li><li><strong>Stale dashboard:</strong> inspect API limits, backend logs, timestamp handling and cache duration.</li><li><strong>Unexpected VPD:</strong> confirm Celsius input, percent RH and the correct equation.</li><li><strong>Missing data:</strong> display a gap rather than fabricating a value.</li></ul>
      <h2>What comes next?</h2>
      <p>Once measurements are reliable, the same pipeline can support soil moisture, local trends, planting-window assessment and decision-support models. These applications require separate validation before operational recommendations are trusted.</p>
      <p><strong>Explore the live application:</strong> <a href="https://kalendertanam.tobasmartfarming.com">kalendertanam.tobasmartfarming.com</a></p>
      <p className="text-sm">Further reading: <a href="https://www.ecowitt.com/" target="_blank" rel="noopener noreferrer">Ecowitt official product and support documentation</a>.</p>
    </article>
    <p className="mt-10"><Link href="/insights">← Back to Insights</Link></p>
  </main>;
}
