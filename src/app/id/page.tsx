import { BaligeWeatherCard } from "@/components/BaligeWeatherCard";
import { StationLatest } from "@/components/StationLatest";
import { PortalQuickAccess } from "@/components/PortalQuickAccess";
import { LatestArticles } from "@/components/LatestArticles";
import { ContentPillars } from "@/components/ContentPillars";
import { ClimateMetrics } from "@/components/ClimateMetrics";
import { AcademicOverview } from "@/components/AcademicOverview";
import type { Metadata } from "next";
import { About } from "@/components/About";
import { Articles } from "@/components/Articles";
import { ResearchStories, CollaborationPaths, ResourceLinks } from "@/components/ResearchStories";
import { Facility } from "@/components/Facility";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { SeasonalTicker } from "@/components/SeasonalTicker";
import { Hero } from "@/components/Hero";
import { Research } from "@/components/Research";

export const metadata: Metadata = {
  title: "Portal Riset, Inovasi dan Pendidikan",
  description: "Portal riset pertanian presisi, IoT, kontrol iklim berbasis AI, dan laboratorium teknik interaktif dari Toba, Indonesia.",
  alternates: { canonical: "/id/", languages: { en: "/", id: "/id/", "x-default": "/" } },
};

export default function Home() {
  return (
    <>
      <Header locale="id" />
      <SeasonalTicker locale="id" />
      <main id="main" className="portal-home">
        <Hero locale="id" />
        <BaligeWeatherCard locale="id" />
        <StationLatest locale="id" />
        <ContentPillars locale="id" />
        <PortalQuickAccess locale="id" />
        <LatestArticles locale="id" />
        <ResearchStories locale="id" />
        <ClimateMetrics locale="id" />
        <About />
        <Facility />
        <Gallery />
        <Articles />
        <Research />
        <AcademicOverview locale="id" />
        <ResourceLinks locale="id" />
        <CollaborationPaths locale="id" />
      </main>
      <Footer locale="id" />
    </>
  );
}

