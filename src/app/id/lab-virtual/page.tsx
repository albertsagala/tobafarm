import type { Metadata } from "next";
import { VirtualLab } from "@/components/VirtualLab";
export const metadata: Metadata = {
  title: "Laboratorium Virtual Teknik Elektro",
  description: "Empat belas eksperimen interaktif Teknik Elektro: IoT, pertanian cerdas, robotika, energi, sinyal, kendali, AI, elektronika, lalu lintas, telekomunikasi, keamanan IoT, dan smart grid.",
  alternates: { canonical: "/id/lab-virtual/", languages: { en: "/virtual-lab/", id: "/id/lab-virtual/" } },
};
export default function Page() { return <VirtualLab locale="id" />; }
