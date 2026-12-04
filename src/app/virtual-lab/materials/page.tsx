import type { Metadata } from "next";
import { VirtualLabMaterials } from "@/components/VirtualLabMaterials";
export const metadata: Metadata = {
  title: "Building Intelligent Systems — Learning Materials",
  description: "Slides, learning module, worksheets, quiz and presenter materials for AI and IoT outreach.",
  alternates: { canonical: "/virtual-lab/materials/", languages: { en: "/virtual-lab/materials/", id: "/id/lab-virtual/materi/" } },
};
export default function Page() { return <VirtualLabMaterials locale="en"/>; }
