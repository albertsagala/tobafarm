import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResearchProject } from "@/components/ResearchProject";
import { projects, projectPath } from "@/lib/research-hub";
const locale="en" as const;
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)return {};return {title:p.title[locale],description:p.question[locale],alternates:{canonical:projectPath(locale,slug),languages:{en:projectPath("en",slug),id:projectPath("id",slug)}}}}
export default async function Page({params}:Props){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();return <ResearchProject locale={locale} project={p}/>}
