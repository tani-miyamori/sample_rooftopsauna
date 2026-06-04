import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Facility } from "@/components/Facility";
import { Pricing } from "@/components/Pricing";
import { Access } from "@/components/Access";
import { ReservationCTA } from "@/components/ReservationCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="mist-divider h-px w-full" />
        <Facility />
        <div className="mist-divider h-px w-full" />
        <Pricing />
        <div className="mist-divider h-px w-full" />
        <Access />
        <ReservationCTA />
      </main>
      <Footer />
    </>
  );
}
