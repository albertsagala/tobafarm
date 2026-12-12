import { PardomuanActivity, pardomuanMetadata } from "@/components/PardomuanActivity";

export const metadata = pardomuanMetadata("id");

export default function Page() {
  return <PardomuanActivity locale="id" />;
}
