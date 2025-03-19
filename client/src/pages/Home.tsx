import { useState } from "react";
import SolarSystem from "@/components/SolarSystem";
import PlanetInfo from "@/components/PlanetInfo";
import PlanetComparison from "@/components/PlanetComparison";

export default function Home() {
  const [selectedPlanetId, setSelectedPlanetId] = useState<number | undefined>(undefined);

  const handlePlanetSelect = (planetId: number) => {
    setSelectedPlanetId(planetId);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row gap-6" id="planets">
        {/* Left panel - Interactive visualization */}
        <SolarSystem onPlanetSelect={handlePlanetSelect} />

        {/* Right panel - Information display */}
        <PlanetInfo selectedPlanetId={selectedPlanetId} />
      </div>

      {/* Planet comparison section */}
      <PlanetComparison />
    </div>
  );
}
