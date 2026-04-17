import { CollaborationSection } from "@/features/home/components/sections/collaboration-section";
import { DevHealthStrip } from "@/features/home/components/dev-health-strip";
import { DoctrineSection } from "@/features/home/components/sections/doctrine-section";
import { DocumentedScienceSection } from "@/features/home/components/sections/documented-science-section";
import { HeritageBridgeSection } from "@/features/home/components/sections/heritage-bridge-section";
import { HeroSection } from "@/features/home/components/sections/hero-section";
import { PlateauSection } from "@/features/home/components/sections/plateau-section";
import { ProductArchitectureSection } from "@/features/home/components/sections/product-architecture-section";
import { SpeciesSection } from "@/features/home/components/sections/species-section";
import { TechnicalCapabilitySection } from "@/features/home/components/sections/technical-capability-section";

export function HomePage() {
  return (
    <div className="space-y-20 md:space-y-28">
      <HeroSection />
      <PlateauSection />
      <HeritageBridgeSection />
      <DoctrineSection />
      <ProductArchitectureSection />
      <DocumentedScienceSection />
      <SpeciesSection />
      <TechnicalCapabilitySection />
      <CollaborationSection />
      <DevHealthStrip />
    </div>
  );
}
