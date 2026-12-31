import type { Metadata } from "next";
import { HrView } from "@/components/HrView";
import { hr } from "@/lib/content";

export const metadata: Metadata = {
  title: hr.title.en,
  description: hr.description.en,
};

export default function HrEnglishPage() {
  return <HrView lang="en" />;
}
