import type { Metadata } from "next";
import { VirtualLab } from "@/components/VirtualLab";
export const metadata: Metadata = {
  title: "Electrical Engineering Virtual Laboratory",
  description: "Seven interactive educational experiments in IoT, indoor farming, robotics, energy, signal processing, control and AI.",
  alternates: { canonical: "/virtual-lab/", languages: { en: "/virtual-lab/", id: "/id/lab-virtual/" } },
};
export default function Page() { return <VirtualLab locale="en" />; }
