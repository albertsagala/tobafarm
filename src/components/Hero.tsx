import Image from "next/image";
import Link from "next/link";

export function Hero({locale="id"}:{locale?:"en"|"id"}) {
  const en=locale==="en", lab=en?"/virtual-lab/":"/id/lab-virtual/";
  const t=(english:string,indonesian:string)=>en?english:indonesian;
  return <section id="top" className="bg-white pt-[108px] lg:pt-[144px]">
    <div style={{position:"relative",isolation:"isolate",zIndex:0,overflow:"hidden"}} className="relative isolate z-0 flex min-h-[490px] items-end overflow-hidden bg-navy text-white md:min-h-[535px] lg:min-h-[565px]">
      <Image src="/images/gallery/container-overview.jpg" alt={t("Actual instrumented container farm in North Sumatra","Fasilitas kontainer riset berinstrumen di Sumatera Utara")} fill sizes="100vw" preload style={{pointerEvents:"none",zIndex:0,objectFit:"cover"}} className="pointer-events-none object-cover object-center"/>
      <div aria-hidden style={{position:"absolute",inset:0,zIndex:1,pointerEvents:"none",background:"linear-gradient(90deg, rgba(16,43,67,.98), rgba(16,43,67,.88) 55%, rgba(16,43,67,.32))"}}/>
      <div aria-hidden style={{position:"absolute",inset:0,zIndex:1,pointerEvents:"none",background:"linear-gradient(0deg, rgba(16,43,67,.85), transparent 80%)"}}/>
      <div style={{position:"relative",zIndex:2}} className="relative mx-auto w-full max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <p className="inline-flex border-l-4 border-[#9fe1cd] bg-[#102b43]/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-bright sm:text-sm">{t("Research · Innovation · Education","Riset · Inovasi · Pendidikan")}</p>
        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">{t("Where Agriculture Meets Intelligence.","Pertanian Cerdas, Inovasi dan Pendidikan.")}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/95 md:text-xl md:leading-8">{t("From Lake Toba, advancing container-based indoor farming through distributed sensing, AI, intelligent control, and hands-on engineering education.","Dari Danau Toba, mengembangkan pertanian indoor berbasis kontainer melalui sensor terdistribusi, AI, kendali cerdas, dan pembelajaran teknik interaktif.")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={en?"/research/":"/id/pusat-riset/"} className="rounded-md bg-teal-bright px-6 py-3.5 font-semibold text-navy transition hover:bg-white">{t("Explore research","Jelajahi riset")} →</a>
          <Link href={lab} className="rounded-md border border-white/80 bg-navy/50 px-6 py-3.5 font-semibold text-white transition hover:bg-white hover:text-navy">{t("Virtual Laboratory","Laboratorium Virtual")} →</Link>
          <Link href={en?"/collaboration/":"/id/kolaborasi/"} className="rounded-md px-4 py-3.5 font-medium text-white underline underline-offset-4">{t("Collaborate","Kolaborasi")}</Link>
        </div>
        <p className="mt-8 text-xs text-white/90">{t("Actual Toba Smart Farming research facility, North Sumatra, Indonesia.","Dokumentasi fasilitas riset Toba Smart Farming, Sumatera Utara, Indonesia.")} <a className="underline underline-offset-4" href="#facility">{t("View facility","Lihat fasilitas")} →</a></p>
      </div>
    </div>
    <div className="border-b border-[var(--line)] bg-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-5 py-7 md:grid-cols-4 md:px-8">
        {[["10 ft",t("Instrumented research container","Kontainer riset berinstrumen")],["27 + 1",t("Indoor and outdoor sensor nodes","Node sensor dalam dan luar ruang")],["15",t("Virtual experiments","Eksperimen virtual")],["6",t("Engineering disciplines","Bidang keilmuan teknik")]].map(([value,label])=><div key={value} className="border-l-2 border-teal pl-4 md:pl-6"><dt className="text-3xl font-bold tracking-tight text-forest-deep md:text-4xl">{value}</dt><dd className="mt-1 text-sm leading-5 text-muted">{label}</dd></div>)}
      </dl>
    </div>
    <div className="mx-auto grid max-w-7xl gap-4 px-5 py-6 md:grid-cols-3 md:px-8">
      {[
        [t("Safe reinforcement learning","Reinforcement learning aman"),t("DQN-based supervisory control and physical deployment.","Kontrol supervisori berbasis DQN dan implementasi fisik."),en?"/publications/":"/id/publikasi/"],
        [t("3D spatial microclimate","Mikroklimat spasial 3D"),t("Sparse sensors, Kriging and residual correction.","Sensor terbatas, Kriging, dan koreksi residual."),"/articles/kriging-sarima-microclimate/"],
        [t("Energy-aware indoor farming","Indoor farming sadar energi"),t("IoT, edge control, VPD and operational evidence.","IoT, kontrol edge, VPD, dan bukti operasional."),"/articles/vpd-container-farm/"]
      ].map(([title,description,href])=><article key={href} className="border-t-2 border-teal bg-cream-soft p-4"><h2 className="font-semibold text-forest-deep">{title}</h2><p className="mt-1 text-sm leading-6 text-muted">{description}</p><Link href={href} className="mt-2 inline-block text-sm font-semibold text-teal-deep hover:underline">{t("Related research","Riset terkait")} →</Link></article>)}
    </div>
  </section>;
}
