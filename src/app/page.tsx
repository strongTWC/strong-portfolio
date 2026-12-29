import { Capabilities } from "@/components/Capabilities";
import { Connect } from "@/components/Connect";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Snapshot } from "@/components/Snapshot";
import { TopButton } from "@/components/TopButton";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Snapshot />
        <Work />
        <Capabilities />
        <Experience />
      </main>
      <Connect />
      <TopButton />
    </>
  );
}
