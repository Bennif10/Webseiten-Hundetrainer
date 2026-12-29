import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ContactCta } from "@/components/sections/ContactCta";
import { Hero } from "@/components/sections/Hero";
import { NeedsGrid } from "@/components/sections/NeedsGrid";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { StorySection } from "@/components/sections/StorySection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Welcome } from "@/components/sections/Welcome";

export default function HomePage() {
  return (
    <>
      <Welcome />
      <Hero />
      <StorySection />
      <NeedsGrid />
      <ServicesPreview />
      <AboutTeaser />
      <QuoteBand />
      <Testimonials />
      <ContactCta />
    </>
  );
}
