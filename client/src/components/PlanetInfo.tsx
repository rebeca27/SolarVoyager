import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Planet, PlanetFeature, PlanetFact } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { planetColors } from "@/lib/colors";

interface PlanetInfoProps {
  selectedPlanetId?: number;
}

interface PlanetWithDetails extends Planet {
  features: PlanetFeature[];
  facts: PlanetFact[];
}

export default function PlanetInfo({ selectedPlanetId }: PlanetInfoProps) {
  const [, setLocation] = useLocation();
  const [showPlanetInfo, setShowPlanetInfo] = useState(false);

  // Fetch all planets for the list
  const { data: planets, isLoading: isLoadingPlanets } = useQuery<Planet[]>({
    queryKey: ['/api/planets'],
  });

  // Fetch selected planet details
  const { data: selectedPlanet, isLoading: isLoadingPlanet } = useQuery<PlanetWithDetails>({
    queryKey: ['/api/planets', selectedPlanetId],
    queryFn: () => selectedPlanetId ? fetch(`/api/planets/${selectedPlanetId}`).then(res => res.json()) : null,
    enabled: !!selectedPlanetId,
  });

  // When a planet is selected, show its info
  useEffect(() => {
    if (selectedPlanetId) {
      setShowPlanetInfo(true);
    } else {
      setShowPlanetInfo(false);
    }
  }, [selectedPlanetId]);

  const handlePlanetClick = (planetName: string) => {
    setLocation(`/planets/${planetName.toLowerCase()}`);
  };

  const handleBackClick = () => {
    setShowPlanetInfo(false);
  };

  // Default view (no planet selected)
  const renderDefaultInfo = () => (
    <div className="p-4">
      <h2 className="text-2xl font-['Space_Grotesk'] font-bold text-center mb-4">Our Solar System</h2>
      <p className="text-sm text-gray-300 mb-4">
        Click on any celestial body to learn detailed information about it. Our interactive model shows the planets' relative positions and orbits.
      </p>
      
      <div className="space-y-3 mt-6">
        <h3 className="text-lg font-semibold font-['Space_Grotesk']">Quick Facts</h3>
        <div className="bg-black/30 p-3 rounded-lg">
          <p className="text-sm"><span className="text-yellow-400 font-mono">8</span> planets</p>
          <p className="text-sm"><span className="text-yellow-400 font-mono">1</span> star (The Sun)</p>
          <p className="text-sm"><span className="text-yellow-400 font-mono">200+</span> moons</p>
          <p className="text-sm"><span className="text-yellow-400 font-mono">~4.6</span> billion years old</p>
        </div>
        
        <h3 className="text-lg font-semibold font-['Space_Grotesk'] mt-2">Planets (In order)</h3>
        {isLoadingPlanets ? (
          <div className="space-y-2">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="flex items-center space-x-2">
                <Skeleton className="h-3 w-3 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        ) : (
          <ul className="space-y-2">
            {planets?.filter(p => !p.isSun).map((planet) => (
              <li 
                key={planet.id} 
                className="flex items-center space-x-2 text-sm cursor-pointer hover:bg-black/20 p-1 rounded transition-colors"
                onClick={() => handlePlanetClick(planet.name)}
              >
                <span 
                  className="h-3 w-3 rounded-full" 
                  style={{ backgroundColor: planet.color }}
                ></span>
                <span>{planet.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  // Planet specific info
  const renderPlanetInfo = () => {
    if (isLoadingPlanet || !selectedPlanet) {
      return (
        <div className="p-4 space-y-4">
          <div className="flex items-center mb-4">
            <button className="text-sm flex items-center text-blue-300 hover:text-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          </div>
          
          <div className="flex flex-col items-center">
            <Skeleton className="w-20 h-20 rounded-full mb-3" />
            <Skeleton className="h-8 w-40 mb-2" />
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          
          <Skeleton className="h-[200px] w-full rounded-lg" />
          <Skeleton className="h-[150px] w-full rounded-lg" />
        </div>
      );
    }

    return (
      <div className="p-4">
        <div className="flex items-center mb-4">
          <button 
            onClick={handleBackClick}
            className="text-sm flex items-center text-blue-300 hover:text-blue-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>
        
        <div className="flex flex-col items-center">
          <div 
            className="w-20 h-20 rounded-full mb-3 relative"
            style={{ backgroundColor: selectedPlanet.color }}
          >
            {/* Saturn rings if applicable */}
            {selectedPlanet.name === 'Saturn' && (
              <div 
                className="absolute w-[30px] h-[6px] bg-yellow-200/60 rounded-full -rotate-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              ></div>
            )}
          </div>
          <h2 className="text-2xl font-['Space_Grotesk'] font-bold mb-2">{selectedPlanet.name}</h2>
          <p className="text-sm text-gray-300 text-center mb-4">{selectedPlanet.description}</p>
        </div>
        
        <div className="space-y-4 mt-3">
          <div className="bg-black/30 p-3 rounded-lg">
            <h3 className="text-lg font-semibold font-['Space_Grotesk'] mb-2">Key Facts</h3>
            <div className="space-y-2 text-sm">
              {selectedPlanet.facts.map((fact) => (
                <div key={fact.id} className="flex justify-between">
                  <span className="text-gray-400">{fact.label}:</span>
                  <span className="font-mono">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-black/30 p-3 rounded-lg">
            <h3 className="text-lg font-semibold font-['Space_Grotesk'] mb-2">Composition</h3>
            <p className="text-sm">{selectedPlanet.composition}</p>
          </div>
          
          <div className="bg-black/30 p-3 rounded-lg">
            <h3 className="text-lg font-semibold font-['Space_Grotesk'] mb-2">Unique Features</h3>
            <ul className="text-sm space-y-1">
              {selectedPlanet.features.map((feature) => (
                <li key={feature.id} className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#7b1fa2] mr-1 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {feature.feature}
                </li>
              ))}
            </ul>
          </div>
          
          <button 
            className="w-full py-2 bg-[#7b1fa2] hover:bg-[#7b1fa2]/80 text-white rounded-lg transition-colors mt-2"
            onClick={() => handlePlanetClick(selectedPlanet.name)}
          >
            Learn More About {selectedPlanet.name}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full md:w-1/4 bg-[#263238] rounded-lg shadow-xl overflow-hidden">
      {showPlanetInfo ? renderPlanetInfo() : renderDefaultInfo()}
    </div>
  );
}
