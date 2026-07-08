import Envelope from "@/components/Envelope";
import ScrollReveal from "@/components/ScrollReveal";
import StorySection from "@/components/StorySection";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import VenueSection from "@/components/VenueSection";
import RsvpSection from "@/components/RsvpSection";
import Footer from "@/components/Footer";

export default async function Home() {
  return (
    <Envelope>
      {/* Mounts the IntersectionObserver — no UI output */}
      <ScrollReveal />

      <StorySection />
      <HeroSection />
      <TimelineSection />
      <VenueSection />
      <RsvpSection />
      <Footer />
    </Envelope>
  );
}
