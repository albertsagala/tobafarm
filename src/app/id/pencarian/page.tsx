import type {Metadata} from "next";
import {Header} from "@/components/Header";
import {Footer} from "@/components/Footer";
import {ContentSearch} from "@/components/ContentSearch";
export const metadata:Metadata={title:"Pencarian Konten",description:"Cari konten publik TobaFarm.",robots:{index:false,follow:true},alternates:{canonical:"/id/pencarian/",languages:{en:"/search/",id:"/id/pencarian/"}}};
export default function Page(){return <><Header locale="id" enHref="/search/" idHref="/id/pencarian/"/><main id="main" className="min-h-screen bg-cream-soft pt-32 lg:pt-40"><div className="mx-auto max-w-5xl px-5 md:px-8"><h1 className="text-4xl font-bold text-forest-deep">Pencarian Konten</h1></div><ContentSearch locale="id"/></main><Footer locale="id"/></>}
