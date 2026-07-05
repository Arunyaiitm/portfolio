import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TraceTicker from "@/components/TraceTicker";
import ProofStrip from "@/components/ProofStrip";
import Exhibits from "@/components/Exhibits";
import OrgGraph from "@/components/OrgGraph";
import { Record, OffRecord, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <TraceTicker />
      <ProofStrip />
      <main>
        <Exhibits />
        <OrgGraph />
        <Record />
        <OffRecord />
      </main>
      <Footer />
    </>
  );
}
