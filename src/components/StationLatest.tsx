"use client";

import {useEffect,useState} from "react";
import {ArrowUpRight,CloudRain, Droplets, Gauge, RadioTower, Sun, Thermometer, Wind} from "lucide-react";
import styles from "./StationLatest.module.css";

const fields = [
  ["temperature","Suhu udara","Air temperature","°C",1,Thermometer,"#ba501f"],
  ["humidity","Kelembapan relatif","Relative humidity","%",1,Droplets,"#216baf"],
  ["vpd","VPD udara","Air VPD","kPa",3,Gauge,"#8052a3"],
  ["rain","Hujan hari ini","Rain today","mm",3,CloudRain,"#067785"],
  ["wind","Kecepatan angin","Wind speed","m/s",2,Wind,"#287361"],
  ["radiation","Radiasi surya","Solar irradiance","W/m²",2,Sun,"#a76605"]
] as const;
type Sample={time:number;now:number;rainRate15?:number|null;rain15?:number|null;rain60?:number|null;rainPeak15?:number|null;rainCoverage24?:number|null} & Record<typeof fields[number][0],number|null>;

export function StationLatest({locale}:{locale:"id"|"en"}) {
  const id=locale==="id";
  const lang=id?"id-ID":"en-GB";
  const [sample,setSample]=useState<Sample|null>(null);
  const [failed,setFailed]=useState(false);
  const [now,setNow]=useState(0);
  useEffect(()=>{
    let active=true, busy=false, offset=0;
    const controller=new AbortController();
    async function read(){
      if(busy || document.hidden) return;
      busy=true;
      try{
        const r=await fetch("https://kalendertanam.tobasmartfarming.com/api/itdel-weather",{cache:"no-store",signal:AbortSignal.any([controller.signal,AbortSignal.timeout(12000)])});
        if(!r.ok) throw Error();
        const s:Sample=await r.json();
        if(!Number.isInteger(s.time)||!Number.isInteger(s.now)) throw Error();
        if(active){
          offset=s.now-Date.now()/1000;
          setSample(s);setNow(s.now);setFailed(false);
        }
      }catch{if(active)setFailed(true);}
      finally{busy=false;}
    }
    const tick=setInterval(()=>setNow(Date.now()/1000+offset),10000);
    const poll=setInterval(read,60000);
    document.addEventListener("visibilitychange",read);
    void read();
    return ()=>{active=false;controller.abort();clearInterval(tick);clearInterval(poll);document.removeEventListener("visibilitychange",read);};
  },[]);
  const stale=sample && now-sample.time>300;
  const live=!!sample&&!stale&&!failed;
  const status=failed?(id?"Koneksi terganggu":"Update failed"):!sample?(id?"Memuat":"Loading"):stale?(id?"Data terlambat":"Delayed"):(id?"Terkini":"Live");
  const rate=live?sample?.rainRate15:null;
  const daily=live?sample?.rain:null;
  const category=(v:number|null|undefined,hourly:boolean)=>{
    if(v==null||!Number.isFinite(v)||v<0)return "—";
    const levels=id?["Tidak hujan","Sangat ringan","Ringan","Sedang","Lebat","Sangat lebat","Ekstrem"]:["No rain","Very light","Light","Moderate","Heavy","Very heavy","Extreme"];
    return levels[v===0?0:v<(hourly?1:.5)?1:v<(hourly?5:20)?2:v<(hourly?10:50)?3:v<(hourly?20:100)?4:hourly||v<=150?5:6];
  };
  const metrics=[ [id?"Intensitas rata-rata 15 menit":"15-min mean rain rate",rate,"mm/h"],[id?"Hujan 15 menit":"Rain last 15 min",live?sample?.rain15:null,"mm"],[id?"Hujan 60 menit":"Rain last 60 min",live?sample?.rain60:null,"mm"],[id?"Puncak intensitas teramati hari ini (15 menit)":"Observed peak today (15 min)",live?sample?.rainPeak15:null,"mm/h"],[id?"Kelengkapan data hujan 24 jam":"24h rain data coverage",live?sample?.rainCoverage24:null,"%"],[id?"Volume hujan per hektare":"Rain volume per hectare",daily==null?null:daily*10000,"L/ha"]] as const;
  const time=sample?new Date(sample.time*1000):null;
  return <section id="ecowitt" className={styles.shell} aria-labelledby="station-title">
    <div className={styles.card}>
      <div className={styles.info}>
        <div className={styles.eyebrow}><RadioTower size={17}/> ECOWITT GW1100</div>
        <h2 id="station-title" className="font-display">{id?"Cuaca di IT Del":"Weather at IT Del"}</h2>
        <p>Laguboti · {id?"Sumatera Utara":"North Sumatra"}</p>
        <div className={styles.stamp}>
          <span role="status" data-live={live}>{status}</span>
          {time&&<time dateTime={time.toISOString()}>{time.toLocaleString(lang,{timeZone:"Asia/Jakarta",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:false})} WIB</time>}
        </div>
        <p>{failed?(sample?(id?"Menampilkan pembacaan terakhir yang tersimpan.":"Showing the last available reading."):(id?"Data belum tersedia. Mencoba lagi dalam satu menit.":"Data unavailable. Retrying in one minute.")):(id?"Pembaruan otomatis setiap menit.":"Updates automatically every minute.")}</p>
        <a href="https://kalendertanam.tobasmartfarming.com/#itdel">{id?"Lihat grafik dan unduh CSV":"View charts and download CSV"} <ArrowUpRight size={17}/></a>
        <svg viewBox="0 0 520 105" aria-hidden="true" preserveAspectRatio="none">
          <circle cx="418" cy="56" r="34" fill="#f7c46a"/>
          <path fill="#327779" d="M0 74L75 48 117 59 205 23 235 32 264 25 365 62 411 51 460 39 520 55V105H0Z"/>
          <path fill="#219083" d="M0 61Q64 51 155 79T340 67T520 64V105H0Z"/>
          <path fill="#0b5054" d="M0 87Q80 60 200 91T440 79L520 64V105H0Z"/>
        </svg>
      </div>
      <div className={styles.readings}>
        <table aria-label={id?"Pengukuran terbaru IT Del":"Latest IT Del readings"}>
          <thead><tr><th scope="col">{id?"Parameter":"Measurement"}</th><th scope="col">{id?"Nilai terakhir":"Latest value"}</th></tr></thead>
          <tbody>{fields.map(([key,indo,en,unit,precision,Icon,color])=>{
            const v=sample?.[key];
            return <tr key={key}><th scope="row"><div><Icon size={19} color={color} aria-hidden="true"/>{id?indo:en}</div></th>
              <td>{v==null?"—":<>{v.toLocaleString(lang,{maximumFractionDigits:precision})} <small>{unit}</small></>}</td></tr>;
          })}</tbody>
        </table>
        <h3>{id?"Analisis intensitas hujan":"Rainfall intelligence"}</h3>
        <p>{id?"Kategori harian":"Daily category"}: <b>{category(daily,false)}</b> · {id?"Intensitas 15 menit":"15-min intensity"}: <b>{category(rate,true)}</b></p>
        <table aria-label={id?"Analisis hujan":"Rain analytics"}><tbody>{metrics.map(([label,value,unit])=><tr key={label}><th scope="row">{label}</th><td>{value==null||!Number.isFinite(value)?"—":<>{value.toLocaleString(lang,{maximumFractionDigits:2})} <small>{unit}</small></>}</td></tr>)}</tbody></table>
        <p>{id?"Intensitas merupakan estimasi rata-rata 15 menit, bukan laju sesaat. Jendela yang tidak lengkap atau melewati reset tengah malam tidak dihitung.":"Rate is a 15-minute mean estimate, not instantaneous. Incomplete windows or midnight resets are excluded."}</p>
        <p>{rate!=null&&rate>=10?(id?"Waspadai limpasan dan genangan; periksa drainase.":"Check drainage and potential runoff."):(id?"Evaluasi kebutuhan irigasi berdasarkan kelembapan tanah dan neraca air.":"Assess irrigation needs using soil moisture and water balance.")}</p>
        <p>{id?"VPD dihitung dari suhu dan kelembapan. Hujan terakumulasi sejak 00.00 WIB. Tanda — berarti data belum tersedia.":"VPD is derived from temperature and humidity. Rain totals start at midnight WIB. A dash indicates missing data."}</p>
      </div>
    </div>
  </section>;
}
