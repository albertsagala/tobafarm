import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { isValidEmail, site } from "@/lib/site";
import { portalGroups } from "@/lib/portal-nav";

export function Footer({locale="en"}:{locale?:"en"|"id"}){
  const id=locale==="id", home=id?"/id/":"/", t=(en:string,ina:string)=>id?ina:en;
  const email=isValidEmail(site.email)?site.email:null;
  const groups=portalGroups(locale);
  return <footer className="border-t-4 border-teal bg-navy text-cream">
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
      <div className="grid gap-9 border-b border-white/20 pb-9 md:grid-cols-[1fr_1.4fr]">
        <div><a href={home} className="inline-block text-white" aria-label="Toba Smart Farming"><Logo/></a><h2 className="mt-4 text-xl font-semibold text-white">Research, Innovation & Education</h2><p className="mt-3 max-w-md text-sm leading-7 text-cream/85">{t(site.description,"Toba Smart Farming meneliti pertanian dalam ruang berbasis kontainer melalui jaringan sensor, analisis mikroklimat spasial, dan kendali iklim berbasis AI.")}</p><p className="mt-3 text-sm text-cream/85">{t("North Sumatra, Indonesia","Sumatera Utara, Indonesia")}</p><div className="mt-4"><LanguageSwitch locale={locale} enHref="/" idHref="/id/"/></div></div>
        <div className="rounded-lg border border-white/20 bg-white/5 p-6"><p className="text-xs font-semibold uppercase tracking-wider text-teal-bright">{t("Work with us","Berkolaborasi")}</p><h3 className="mt-2 text-2xl font-semibold text-white">{t("Bring ideas into practice.","Wujudkan gagasan menjadi praktik.")}</h3><p className="mt-2 text-sm leading-6 text-cream/85">{t("Joint research, educational experiences, technology pilots and community engagement.","Riset bersama, pembelajaran, pilot teknologi dan pengabdian masyarakat.")}</p><a href={id?"/id/kolaborasi/":"/collaboration/"} className="mt-5 inline-block rounded-md bg-teal-bright px-5 py-3 text-sm font-semibold text-navy">{t("Explore collaboration","Jelajahi kolaborasi")} →</a>{email?<p className="mt-3 text-sm"><a href={"mailto:"+email} className="break-all underline">{email}</a></p>:null}</div>
      </div>
      <nav aria-label={t("Footer navigation","Navigasi footer")} className="mt-9 grid gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">{groups.map(g=><div key={g.key}><h3 className="text-sm font-semibold uppercase tracking-wide text-teal-bright">{g.label}</h3><ul className="mt-4 space-y-2.5 text-sm leading-5 text-cream/85">{g.links.map(l=><li key={l.href}><a href={l.href} className="hover:text-white hover:underline">{l.label}</a></li>)}</ul></div>)}</nav>
    </div>
    <div className="border-t border-white/20"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-xs text-cream/75 md:px-8"><span>© {new Date().getFullYear()} {site.name}</span><div className="flex flex-wrap gap-4"><a href="/equipment/" className="underline">IoT Equipment</a><a href="/privacy-policy/" className="underline">{t("Privacy","Privasi")}</a><a href="/affiliate-disclosure/" className="underline">{t("Affiliate Disclosure","Pengungkapan Afiliasi")}</a></div></div></div>
  </footer>;
}
