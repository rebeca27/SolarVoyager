import { useQuery } from "@tanstack/react-query";
import { Planet } from "@shared/schema";
import { useLocation } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function PlanetComparison() {
  const [, setLocation] = useLocation();
  
  // Fetch all planets
  const { data: planets, isLoading } = useQuery<Planet[]>({
    queryKey: ['/api/planets'],
  });

  const handlePlanetClick = (planetName: string) => {
    setLocation(`/planets/${planetName.toLowerCase()}`);
  };

  if (isLoading) {
    return (
      <section className="mt-10" id="comparison">
        <Skeleton className="h-10 w-48 mb-6" />
        <Skeleton className="h-[400px] w-full rounded-lg" />
      </section>
    );
  }

  if (!planets) {
    return (
      <section className="mt-10" id="comparison">
        <h2 className="text-2xl font-['Space_Grotesk'] font-bold mb-6">Planet Comparison</h2>
        <p>Failed to load planet data. Please try again later.</p>
      </section>
    );
  }

  // Filter out the Sun and sort planets by order from Sun
  const sortedPlanets = planets
    .filter(p => !p.isSun)
    .sort((a, b) => a.orderFromSun - b.orderFromSun);

  return (
    <section className="mt-10" id="comparison">
      <h2 className="text-2xl font-['Space_Grotesk'] font-bold mb-6">Planet Comparison</h2>
      
      <div className="overflow-x-auto bg-[#263238]/50 rounded-lg shadow-lg p-4">
        <div className="min-w-max">
          {/* Planet size comparison visualization */}
          <div className="h-64 flex items-center justify-start space-x-4 px-4 mb-8">
            {sortedPlanets.map((planet) => {
              // Calculate relative size for visualization
              let size = 5; // minimum size
              
              if (planet.name === 'Jupiter') size = 56;
              else if (planet.name === 'Saturn') size = 48;
              else if (planet.name === 'Uranus' || planet.name === 'Neptune') size = 20;
              else if (planet.name === 'Earth' || planet.name === 'Venus') size = 5;
              else if (planet.name === 'Mars') size = 3;
              else if (planet.name === 'Mercury') size = 2;
              
              return (
                <div 
                  key={planet.id} 
                  className="flex flex-col items-center justify-end h-full cursor-pointer"
                  onClick={() => handlePlanetClick(planet.name)}
                >
                  <div 
                    className={`w-${size} h-${size} rounded-full relative`}
                    style={{ 
                      backgroundColor: planet.color,
                      width: `${size}px`,
                      height: `${size}px`
                    }}
                  >
                    {/* Saturn rings */}
                    {planet.name === 'Saturn' && (
                      <div 
                        className="absolute w-[68px] h-[12px] bg-yellow-200/60 rounded-full -rotate-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      ></div>
                    )}
                  </div>
                  <span className="text-xs mt-2">{planet.name}</span>
                </div>
              );
            })}
          </div>
          
          <p className="text-sm text-gray-300 mb-6 text-center">Above visualization shows relative sizes of planets (not to exact scale)</p>
          
          {/* Planet data comparison */}
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-[#1a237e]/30">
                <th className="py-3 px-4 text-left">Planet</th>
                <th className="py-3 px-4 text-left">Distance from Sun (AU)</th>
                <th className="py-3 px-4 text-left">Diameter (km)</th>
                <th className="py-3 px-4 text-left">Mass (Earth = 1)</th>
                <th className="py-3 px-4 text-left">Orbital Period</th>
                <th className="py-3 px-4 text-left">Moons</th>
                <th className="py-3 px-4 text-left">Temperature (°C)</th>
              </tr>
            </thead>
            <tbody>
              {sortedPlanets.map((planet) => (
                <tr 
                  key={planet.id}
                  className={`border-b border-gray-700 hover:bg-black/20 cursor-pointer ${planet.name === 'Earth' ? 'bg-[#1a237e]/10' : ''}`}
                  onClick={() => handlePlanetClick(planet.name)}
                >
                  <td className="py-3 px-4 font-medium flex items-center">
                    <span 
                      className="h-3 w-3 rounded-full mr-2" 
                      style={{ backgroundColor: planet.color }}
                    ></span>
                    {planet.name}
                  </td>
                  <td className="py-3 px-4 font-mono">{planet.distanceFromSun}</td>
                  <td className="py-3 px-4 font-mono">{planet.diameter.toLocaleString()}</td>
                  <td className="py-3 px-4 font-mono">{planet.mass}</td>
                  <td className="py-3 px-4 font-mono">
                    {planet.yearLength < 365 
                      ? `${planet.yearLength} days` 
                      : `${(planet.yearLength / 365.25).toFixed(2)} years`}
                  </td>
                  <td className="py-3 px-4 font-mono">{planet.moons}</td>
                  <td className="py-3 px-4 font-mono">{planet.temperature}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
