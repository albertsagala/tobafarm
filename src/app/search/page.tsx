import type {Metadata} from "next";
import {Header} from "@/components/Header";
import {Footer} from "@/components/Footer";
import {ContentSearch} from "@/components/ContentSearch";
export const metadata:Metadata={title:"Content Search",description:"Search public TobaFarm content.",robots:{index:false,follow:true},alternates:{canonical:"/search/",languages:{en:"/search/",id:"/id/pencarian/"}}};
export default function Page(){return <><Header locale="en" enHref="/search/" idHref="/id/pencarian/"/><main id="main" className="min-h-screen bg-cream-soft pt-32 lg:pt-40"><div className="mx-auto max-w-5xl px-5 md:px-8"><h1 className="text-4xl font-bold text-forest-deep">Content Search</h1></div><ContentSearch locale="en"/></main><Footer locale="en"/></>}
