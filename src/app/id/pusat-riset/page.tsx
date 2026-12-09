import type { Metadata } from "next";
import { ResearchHub } from "@/components/ResearchHub";
import { hubPath } from "@/lib/research-hub";
export const metadata:Metadata={title:"Pusat Riset",description:"Jelajahi proyek penelitian terdokumentasi, studi terpublikasi, bukti eksperimen dan sumber daya riset Toba Smart Farming.",alternates:{canonical:hubPath("id"),languages:{en:hubPath("en"),id:hubPath("id")}}};
export default function Page(){return <ResearchHub locale="id"/>}
