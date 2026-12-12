"use client";
import {useEffect,useState} from "react";
import {interests} from "@/lib/academy";
export function AcademyInterest({locale}:{locale:"en"|"id"}){
 const id=locale==="id",t=(en:string,ina:string)=>id?ina:en;
 const [available,setAvailable]=useState<boolean|null>(null),[program,setProgram]=useState("esp32-iot"),[busy,setBusy]=useState(false),[message,setMessage]=useState(""),[sent,setSent]=useState(false);
 useEffect(()=>{const hash=location.hash.slice(1);if(interests.some(p=>p.value===hash))setProgram(hash);fetch("/api/academy-interest",{cache:"no-store",signal:AbortSignal.timeout(6000)}).then(r=>r.ok?r.json():null).then(v=>setAvailable(v?.available===true)).catch(()=>setAvailable(false))},[]);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(!available||busy)return;setBusy(true);setMessage("");const form=e.currentTarget,fd=new FormData(form);
 try{const r=await fetch("/api/academy-interest",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:fd.get("name"),email:fd.get("email"),message:fd.get("message"),program,locale,consent:fd.get("consent")==="on",website:fd.get("website")})});const result=await r.json();if(r.ok&&result.accepted===true){setSent(true);form.reset();setMessage(t("Your interest has been recorded. This is not a booking or payment.","Minat Anda telah tercatat. Ini bukan pemesanan atau pembayaran."))}else setMessage(t("Unable to record interest. Please try again later.","Minat belum berhasil dicatat. Silakan coba lagi nanti."))}catch{setMessage(t("Connection failed. Nothing has been confirmed.","Koneksi gagal. Belum ada konfirmasi."))}finally{setBusy(false)}}
 const labels:Record<string,string>={
 "esp32-iot":"Dasar ESP32 dan Internet of Things","iot-aws":"Dari IoT ke AWS Cloud",
 networking:"Pelatihan jaringan komputer","smart-farming":"AI untuk pertanian cerdas",
 "iot-review":"Review arsitektur monitoring IoT","research-partnership":"Kerja sama riset",
 "institutional-workshop":"Workshop institusi"
 };
 const options=interests.map(p=>({...p,label:id?labels[p.value]??p.label:p.label}));
 const topic=options.find(p=>p.value===program)?.label;
 const [copyStatus,setCopyStatus]=useState("");
 const draft=program==="institutional-workshop"
 ?t("Hello TobaFarm, could you share the dates, fees and minimum group size for an ESP32 to Grafana workshop at our institution?","Halo TobaFarm, saya tertarik mengadakan workshop ESP32 hingga Grafana di institusi kami. Boleh minta informasi jadwal, biaya, dan jumlah minimal peserta?")
 :t(`Hello TobaFarm, I am interested in ${topic}. Could you share the details and next steps?`,`Halo TobaFarm, saya tertarik dengan program ${topic}. Boleh minta informasi lebih lanjut dan langkah berikutnya?`);
 return <section className="mx-auto max-w-2xl px-5 py-10 md:px-8">
 {!sent && <div className="mb-6 space-y-4 rounded-2xl border border-[var(--line)] bg-white p-6">
 <h2 className="text-2xl font-bold">{t("Ask TobaFarm about a programme","Tanyakan program ke TobaFarm")}</h2>
 <label className="block font-semibold">{t("Programme or service","Program atau layanan")}<select name="program" id="interest-program" disabled={busy} value={program} onChange={e=>{setProgram(e.target.value);setCopyStatus("")}} className="mt-2 block w-full rounded-md border p-3 font-normal">{options.map(p=><option value={p.value} key={p.value}>{p.label}</option>)}</select></label>
 {available===false && <>
 <p className="text-sm leading-6 text-muted">{t("For adults only. Copy this message, open Albert Sagala’s LinkedIn profile and paste it into a message or connection request.","Untuk usia 18 tahun ke atas. Salin teks berikut, buka profil LinkedIn Albert Sagala, lalu tempel di pesan atau undangan koneksi.")}</p>
 <p id="interest-draft" className="select-all rounded-lg bg-cream-soft p-4 leading-7">{draft}</p>
 <div className="flex flex-wrap gap-3">
 <button type="button" className="rounded-lg border px-5 py-3 font-bold" onClick={async()=>{
   try{await navigator.clipboard.writeText(draft);setCopyStatus(t("Copied. Paste the message in LinkedIn.","Teks tersalin. Tempel pesan di LinkedIn."))}
   catch{setCopyStatus(t("Select the text above and copy it manually.","Pilih teks di atas dan salin secara manual."))}
 }}>{t("Copy message","Salin pesan")}</button>
 <a id="interest-contact" className="inline-flex rounded-lg bg-[#075b50] px-5 py-3 font-bold text-white" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/albert-sagala-47b963235">
 {t("Open LinkedIn","Buka LinkedIn")} ↗</a>
 </div>
 <p role="status" className="text-sm">{copyStatus}</p></>}
 </div>}
 {available && !sent && <form id="academy-interest-form" onSubmit={submit} className="space-y-5 rounded-xl border border-[var(--line)] bg-white p-6"><h2 className="text-xl font-bold">{t("Contact TobaFarm","Hubungi TobaFarm")}</h2>
 <p>{t("We use these details to reply by email.","Kami akan menanggapi pertanyaan Anda melalui email.")}</p><label className="block font-semibold">{t("Name","Nama")}<input required name="name" maxLength={100} autoComplete="name" className="mt-2 block w-full rounded-md border p-3 font-normal"/></label><label className="block font-semibold">{t("Email address","Alamat email")}<input required type="email" name="email" maxLength={254} autoComplete="email" className="mt-2 block w-full rounded-md border p-3 font-normal"/></label><label className="block font-semibold">{t("Question (optional)","Pertanyaan (opsional)")}<textarea name="message" maxLength={1000} rows={4} placeholder={t("Ask about dates or fees. Avoid confidential information.","Tanyakan jadwal atau biaya. Hindari mencantumkan informasi sensitif.")} className="mt-2 block w-full rounded-md border p-3 font-normal"/></label><div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div><label className="flex items-start gap-3 text-sm"><input required name="consent" type="checkbox" className="mt-1"/><span>{t("I am at least 18 and agree to be contacted about my request. I have read the privacy policy.","Saya berusia minimal 18 tahun dan setuju dihubungi terkait permintaan ini. Saya telah membaca kebijakan privasi.")} <a href="/privacy-policy/" className="underline">{t("Privacy policy","Kebijakan privasi")}</a>.</span></label><button type="submit" disabled={busy} className="rounded-md bg-forest px-5 py-3 font-semibold text-white disabled:opacity-60">{busy?t("Submitting…","Mengirim…"):t("Send request","Kirim permintaan")}</button></form>}
 {message&&<p id="interest-message" role="status" className="mt-5 rounded-lg border bg-white p-4">{message}</p>}
 </section>
}
