import type { Metadata } from "next";
import { VirtualLabMaterials } from "@/components/VirtualLabMaterials";
export const metadata: Metadata = {
  title: "Materi Building Intelligent Systems",
  description: "Slide, modul peserta, lembar kerja, kuis dan materi pemateri untuk kegiatan AI dan IoT.",
  alternates: { canonical: "/id/lab-virtual/materi/", languages: { en: "/virtual-lab/materials/", id: "/id/lab-virtual/materi/" } },
};
export default function Page() { return <VirtualLabMaterials locale="id"/>; }
