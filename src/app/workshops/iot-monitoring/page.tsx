import type { Metadata } from "next";
import { ServicesTraining } from "@/components/ServicesTraining";

export const metadata: Metadata = {
  title: "ESP32 to Grafana Workshop for Institutions | TobaFarm",
  description:
    "Hands-on IoT training for universities, schools, and technical teams. Build an ESP32 sensor-to-dashboard pipeline with MQTT, Node-RED, InfluxDB, and Grafana.",
  alternates: {
    canonical: "/workshops/iot-monitoring/",
    languages: {
      en: "/workshops/iot-monitoring/",
      id: "/id/workshop/monitoring-iot/",
    },
  },
  openGraph: {
    title: "ESP32 to Grafana Workshop for Institutions | TobaFarm",
    description:
      "Hands-on institutional training: ESP32 sensing, MQTT messaging, Node-RED, InfluxDB storage, Grafana dashboards, and troubleshooting.",
    url: "https://www.tobasmartfarming.com/workshops/iot-monitoring/",
    type: "website",
  },
};

export default function Page() {
  return <ServicesTraining locale="en" kind="workshop" />;
}
