import {Header} from "@/components/Header";
import {Footer} from "@/components/Footer";
import {EditorialCatalogue} from "@/components/EditorialCatalogue";
import {editorialRecords,editorialPath,topics,searchPath} from "@/lib/editorial";
import Link from "next/link";
export function EditorialHub({locale}:{locale:"en"|"id"}){
 const id=locale==="id",records=editorialRecords(),labels=Object.fromEntries(Object.entries(topics).map(([k,v])=>[k,v[locale]]));
 return <div className="min-h-screen bg-cream-soft"><Header locale={locale} enHref={editorialPath("en")} idHref={editorialPath("id")}/><main id="main"><section className="bg-navy pt-32 text-white lg:pt-40"><div className="mx-auto max-w-7xl px-5 pb-12 md:px-8"><p className="text-xs font-bold uppercase tracking-widest text-teal-bright">TobaFarm · Content & Growth</p><h1 className="mt-4 text-4xl font-bold md:text-6xl">{id?"Artikel, Tutorial & Wawasan":"Articles, Tutorials & Insights"}</h1><p className="mt-4 max-w-3xl text-lg text-cream/90">{id?"Katalog otomatis artikel teknis, catatan riset dan kegiatan. Bahasa asli ditandai; tanggal hanya ditampilkan jika tercantum pada metadata sumber.":"Automatically indexed technical articles, research notes and activities. Original language is labelled; dates are shown only when supplied in source metadata."}</p><Link href={searchPath(locale)} className="mt-5 inline-block rounded-md bg-teal-bright px-5 py-3 font-semibold text-navy">{id?"Cari seluruh konten portal":"Search portal content"} →</Link><a href={id?"/feed-id.xml":"/feed.xml"} className="ml-3 mt-5 inline-block rounded-md border border-white/70 px-5 py-3 font-semibold text-white">RSS →</a></div></section><EditorialCatalogue records={records} labels={labels} locale={locale}/></main><Footer locale={locale}/></div>
}
