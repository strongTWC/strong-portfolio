import type { Metadata } from "next";
import { HrView } from "@/components/HrView";
import { hr } from "@/lib/content";

export const metadata: Metadata = {
  title: hr.title.th,
  description: hr.description.th,
};

export default function HrPage() {
  return <HrView lang="th" />;
}
