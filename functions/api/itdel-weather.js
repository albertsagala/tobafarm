// Read-only projection. Never forward request headers or station credentials.
export async function onRequestGet() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const res = await fetch("https://kalendertanam.tobasmartfarming.com/api/ecowitt", {
      redirect: "error", signal: AbortSignal.timeout(8500)
    });
    if (!res.ok) throw Error();
    const data = await res.json();
    const now = Math.floor(Date.now()/1000);
    if (!Number.isInteger(data?.time) || data.time < 946684800 || data.time > now + 90) throw Error();
    const sample = { time: data.time, now };
    for (const key of ["temperature","humidity","vpd","rain","wind","radiation"]) {
      sample[key] = Number.isFinite(data[key]) ? data[key] : null;
    }
    if (sample.temperature === null || sample.humidity === null) throw Error();
    return Response.json(sample, { headers });
  } catch {
    return Response.json({unavailable:true}, {status:503, headers});
  }
}
