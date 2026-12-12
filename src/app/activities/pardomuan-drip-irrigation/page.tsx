import { PardomuanActivity, pardomuanMetadata } from "@/components/PardomuanActivity";

export const metadata = pardomuanMetadata("en");

export default function Page() {
  return <PardomuanActivity locale="en" />;
}
