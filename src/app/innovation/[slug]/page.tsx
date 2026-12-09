import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InnovationPlatform} from "@/components/InnovationHub";
import {platforms,platformPath} from "@/lib/innovation";
const locale="en" as const;
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return platforms.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=platforms.find(x=>x.slug===slug);if(!p)return {};return {title:p.name+" — Innovation Ecosystem",description:p.summary[locale],alternates:{canonical:platformPath(locale,slug),languages:{en:platformPath("en",slug),id:platformPath("id",slug)}}}}
export default async function Page({params}:Props){const {slug}=await params;const p=platforms.find(x=>x.slug===slug);if(!p)notFound();return <InnovationPlatform locale={locale} platform={p}/>}
