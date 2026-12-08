import type { Metadata } from "next";
import { VirtualLab } from "@/components/VirtualLab";
export const metadata: Metadata = {
  title: "Electrical Engineering Virtual Laboratory",
  description: "Thirteen interactive electrical engineering experiments in IoT, farming, robotics, energy, signal processing, control, AI, electronics, traffic, telecommunications, cybersecurity and smart grids.",
  alternates: { canonical: "/virtual-lab/", languages: { en: "/virtual-lab/", id: "/id/lab-virtual/" } },
};
export default function Page() { return <VirtualLab locale="en" />; }
