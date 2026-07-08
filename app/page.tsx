import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TraceTicker from "@/components/TraceTicker";
import ProofStrip from "@/components/ProofStrip";
import Analysis from "@/components/Analysis";
import Exhibits from "@/components/Exhibits";
import OrgGraph from "@/components/OrgGraph";
import JourneyVideo from "@/components/JourneyVideo";
import { Record, OffRecord, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <TraceTicker />
      <ProofStrip />
      <main>
        <Analysis />
        <OrgGraph />
        <Exhibits />
        <JourneyVideo />
        <Record />
        <OffRecord />
      </main>
      <Footer />
    </>
  );
}
