import { useQuery } from "@tanstack/react-query";
import { Planet, PlanetFeature, PlanetFact } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

interface PlanetDetailProps {
  planetName: string;
}

interface PlanetWithDetails extends Planet {
  features: PlanetFeature[];
  facts: PlanetFact[];
}

export default function PlanetDetail({ planetName }: PlanetDetailProps) {
  // Fetch planet details
  const { data: planet, isLoading } = useQuery<PlanetWithDetails>({
    queryKey: ['/api/planets/name', planetName],
    queryFn: () => fetch(`/api/planets/name/${planetName}`).then(res => res.json()),
  });

  if (isLoading) {
    return (
      <section className="mt-10 bg-[#1a237e]/10 rounded-lg p-6">
        <Skeleton className="h-12 w-48 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-[400px] rounded-lg" />
          <Skeleton className="h-[400px] rounded-lg" />
          <Skeleton className="h-[400px] rounded-lg" />
        </div>
        <Skeleton className="h-[300px] w-full mt-6 rounded-lg" />
      </section>
    );
  }

  if (!planet) {
    return (
      <div className="mt-10 bg-[#1a237e]/10 rounded-lg p-6">
        <h2 className="text-3xl font-['Space_Grotesk'] font-bold mb-6">Planet Not Found</h2>
        <p>We couldn't find information about this planet. Please try another one.</p>
      </div>
    );
  }

  return (
    <section className="mt-10 bg-[#1a237e]/10 rounded-lg p-6">
      <h2 className="text-3xl font-['Space_Grotesk'] font-bold mb-6">Explore {planet.name}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Planet Overview */}
        <div className="bg-gradient-to-br from-[#1a237e]/40 to-black/70 rounded-lg shadow-lg overflow-hidden">
          <div className="relative h-48 bg-black overflow-hidden">
            <div 
              className="absolute w-32 h-32 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 shadow-lg"
              style={{ 
                backgroundColor: planet.color,
                animation: 'rotate 8s linear infinite',
              }}
            >
              {/* Saturn rings if applicable */}
              {planet.name === 'Saturn' && (
                <div 
                  className="absolute w-[45px] h-[9px] bg-yellow-200/60 rounded-full -rotate-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                ></div>
              )}
            </div>
          </div>
          <div className="p-4">
            <h3 className="text-xl font-['Space_Grotesk'] font-bold mb-2">{planet.name}</h3>
            <p className="text-sm text-gray-300 mb-3">{planet.description}</p>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Diameter:</span>
                <span className="font-mono">{planet.diameter.toLocaleString()} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Mass:</span>
                <span className="font-mono">{planet.mass} Earth masses</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Day Length:</span>
                <span className="font-mono">
                  {planet.dayLength < 1 
                    ? `${Math.round(planet.dayLength * 24)} hours` 
                    : `${planet.dayLength} Earth days`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Year Length:</span>
                <span className="font-mono">
                  {planet.yearLength < 365 
                    ? `${planet.yearLength} days` 
                    : `${(planet.yearLength / 365.25).toFixed(2)} years`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Moons:</span>
                <span className="font-mono">{planet.moons}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interesting Facts */}
        <div className="bg-gradient-to-br from-[#1a237e]/40 to-black/70 rounded-lg shadow-lg overflow-hidden">
          <div className="p-5">
            <h3 className="text-xl font-['Space_Grotesk'] font-bold mb-4">Did You Know?</h3>
            
            <div className="space-y-4">
              {planet.features.map((feature, index) => (
                <div key={feature.id} className="bg-black/30 p-3 rounded-lg">
                  <h4 className="font-semibold text-blue-300 mb-1">
                    {index === 0 ? `${planet.name}'s ${index === 0 ? 'Unique' : ''} Features` : ''}
                  </h4>
                  <p className="text-sm">{feature.feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Composition & Structure */}
        <div className="bg-gradient-to-br from-[#1a237e]/40 to-black/70 rounded-lg shadow-lg overflow-hidden">
          <div className="p-5">
            <h3 className="text-xl font-['Space_Grotesk'] font-bold mb-4">Structure & Composition</h3>
            
            {planet.name === 'Earth' ? (
              <div className="relative h-52 mb-4">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-700 via-orange-600 to-yellow-500 animate-pulse"></div>
                <div className="absolute inset-[15%] rounded-full bg-gradient-to-r from-orange-600 to-yellow-500"></div>
                <div className="absolute inset-[30%] rounded-full bg-gray-800"></div>
                <div className="absolute inset-[45%] rounded-full bg-blue-600 opacity-80"></div>
                
                <div className="absolute top-1/2 left-[15%] -translate-y-1/2 text-[10px] font-mono">Inner<br/>Core</div>
                <div className="absolute top-1/2 left-[28%] -translate-y-1/2 text-[10px] font-mono">Outer<br/>Core</div>
                <div className="absolute top-1/2 left-[38%] -translate-y-1/2 text-[10px] font-mono">Mantle</div>
                <div className="absolute top-1/2 left-[52%] -translate-y-1/2 text-[10px] font-mono">Crust</div>
              </div>
            ) : (
              <div className="relative h-52 mb-4 flex items-center justify-center">
                {/* Gas giants */}
                {['Jupiter', 'Saturn', 'Uranus', 'Neptune'].includes(planet.name) ? (
                  <div className="relative w-44 h-44">
                    <div 
                      className="absolute inset-0 rounded-full animate-pulse"
                      style={{ backgroundColor: planet.color }}
                    ></div>
                    <div className="absolute inset-[15%] rounded-full opacity-80" style={{ 
                      backgroundColor: planet.name === 'Jupiter' || planet.name === 'Saturn' 
                        ? '#f0c080' 
                        : '#a0d0e0' 
                    }}></div>
                    <div className="absolute inset-[40%] rounded-full bg-blue-900 opacity-60"></div>
                    <div className="absolute top-1/2 left-[15%] -translate-y-1/2 text-[10px] font-mono">Atmosphere</div>
                    <div className="absolute top-1/2 left-[30%] -translate-y-1/2 text-[10px] font-mono">Liquid</div>
                    <div className="absolute top-1/2 left-[45%] -translate-y-1/2 text-[10px] font-mono">Core</div>
                  </div>
                ) : (
                  /* Rocky planets */
                  <div className="relative w-44 h-44">
                    <div 
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: planet.color }}
                    ></div>
                    <div className="absolute inset-[20%] rounded-full bg-orange-700"></div>
                    <div className="absolute inset-[40%] rounded-full bg-red-600"></div>
                    <div className="absolute inset-[60%] rounded-full bg-red-900"></div>
                    <div className="absolute top-1/2 left-[15%] -translate-y-1/2 text-[10px] font-mono">Crust</div>
                    <div className="absolute top-1/2 left-[35%] -translate-y-1/2 text-[10px] font-mono">Mantle</div>
                    <div className="absolute top-1/2 left-[50%] -translate-y-1/2 text-[10px] font-mono">Core</div>
                  </div>
                )}
              </div>
            )}
            
            <div className="space-y-3 text-sm">
              <p className="text-center mb-4 italic">{planet.composition}</p>
              {planet.facts.slice(0, 4).map(fact => (
                <p key={fact.id}>
                  <span className="text-blue-300 font-semibold">{fact.label}:</span> {fact.value}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Data Section */}
      <div className="mt-6 bg-gradient-to-br from-[#1a237e]/40 to-black/70 rounded-lg shadow-lg p-5">
        <h3 className="text-xl font-['Space_Grotesk'] font-bold mb-4">Detailed Data</h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-3 px-4 text-left">Property</th>
                <th className="py-3 px-4 text-left">Value</th>
                <th className="py-3 px-4 text-left">Comparison</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              <tr>
                <td className="py-3 px-4 font-medium">Average Distance from Sun</td>
                <td className="py-3 px-4 font-mono">{planet.distanceFromSun} AU</td>
                <td className="py-3 px-4 text-gray-400">{(planet.distanceFromSun * 149.6).toFixed(1)} million km</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Orbital Period</td>
                <td className="py-3 px-4 font-mono">
                  {planet.yearLength < 365 
                    ? `${planet.yearLength} days` 
                    : `${(planet.yearLength / 365.25).toFixed(2)} Earth years`}
                </td>
                <td className="py-3 px-4 text-gray-400">
                  {planet.name === 'Earth' ? '1 Earth year' : `${planet.yearLength.toLocaleString()} Earth days`}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Day Length</td>
                <td className="py-3 px-4 font-mono">
                  {planet.dayLength < 1 
                    ? `${Math.round(planet.dayLength * 24)} hours` 
                    : `${planet.dayLength} Earth days`}
                </td>
                <td className="py-3 px-4 text-gray-400">
                  {planet.name === 'Earth' ? '24 hours' : (planet.dayLength < 1 ? `${(planet.dayLength * 24).toFixed(2)} hours` : `${planet.dayLength * 24} hours`)}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Diameter</td>
                <td className="py-3 px-4 font-mono">{planet.diameter.toLocaleString()} km</td>
                <td className="py-3 px-4 text-gray-400">
                  {planet.name === 'Earth' 
                    ? '1 Earth diameter' 
                    : `${(planet.diameter / 12742).toFixed(2)} × Earth`}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Mass</td>
                <td className="py-3 px-4 font-mono">{planet.mass} Earth masses</td>
                <td className="py-3 px-4 text-gray-400">
                  {planet.name === 'Earth' 
                    ? '5.97 × 10^24 kg' 
                    : `${planet.mass} × Earth's mass`}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Surface Temperature</td>
                <td className="py-3 px-4 font-mono">{planet.temperature}</td>
                <td className="py-3 px-4 text-gray-400">
                  {planet.name === 'Earth' ? 'Average: 15°C' : ''}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Moons</td>
                <td className="py-3 px-4 font-mono">{planet.moons}</td>
                <td className="py-3 px-4 text-gray-400">
                  {planet.moons === 1 ? 'Earth has 1 moon (Luna)' : ''}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
