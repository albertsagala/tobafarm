import type { Metadata } from "next";
import { ServicesTraining } from "@/components/ServicesTraining";

export const metadata: Metadata = {
  title: "Workshop ESP32–Grafana untuk Institusi | TobaFarm",
  description:
    "Workshop ESP32–Grafana untuk kampus, sekolah, dan tim teknis. Praktik sensor, MQTT, Node-RED, InfluxDB, dashboard Grafana, dan troubleshooting.",
  alternates: {
    canonical: "/id/workshop/monitoring-iot/",
    languages: {
      en: "/workshops/iot-monitoring/",
      id: "/id/workshop/monitoring-iot/",
    },
  },
};

export default function Page() {
  return <ServicesTraining locale="id" kind="workshop" />;
}
