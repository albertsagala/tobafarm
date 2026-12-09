import type { Metadata } from "next";
import { ResearchHub } from "@/components/ResearchHub";
import { hubPath } from "@/lib/research-hub";
export const metadata:Metadata={title:"Research Hub",description:"Explore documented research projects, published studies, experimental evidence and research resources from Toba Smart Farming.",alternates:{canonical:hubPath("en"),languages:{en:hubPath("en"),id:hubPath("id")}}};
export default function Page(){return <ResearchHub locale="en"/>}
