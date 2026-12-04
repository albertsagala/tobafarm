import type { Metadata } from "next";
import { VirtualLab } from "@/components/VirtualLab";
export const metadata: Metadata = {
  title: "Laboratorium Virtual Teknik Elektro",
  description: "Tujuh eksperimen edukatif interaktif tentang IoT, pertanian cerdas, robotika, energi, sinyal, sistem kendali, dan AI.",
  alternates: { canonical: "/id/lab-virtual/", languages: { en: "/virtual-lab/", id: "/id/lab-virtual/" } },
};
export default function Page() { return <VirtualLab locale="id" />; }
