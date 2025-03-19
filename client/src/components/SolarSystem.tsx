import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Planet } from "@shared/schema";

interface SolarSystemProps {
  onPlanetSelect?: (planetId: number) => void;
}

export default function SolarSystem({ onPlanetSelect }: SolarSystemProps) {
  const [, setLocation] = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  
  // Fetch all planets
  const { data: planets, isLoading } = useQuery<Planet[]>({
    queryKey: ['/api/planets'],
  });

  // Handle mousewheel zoom
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale(prev => {
        const newScale = prev - (e.deltaY * 0.001);
        return Math.min(Math.max(0.4, newScale), 1.5);
      });
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel);
    }
    
    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);

  // Scale calculations for different screen sizes
  const isMobile = window.innerWidth < 768;
  const baseSize = isMobile ? 0.6 : 1;
  const scaledSize = baseSize * scale;

  const handlePlanetClick = (planetId: number, planetName: string) => {
    if (onPlanetSelect) {
      onPlanetSelect(planetId);
    } else {
      setLocation(`/planets/${planetName.toLowerCase()}`);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="w-full h-[500px] md:h-[650px] bg-black rounded-lg shadow-xl overflow-hidden relative" 
      style={{
        backgroundColor: "#030724",
        backgroundImage: "radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 5px)",
        backgroundSize: "100px 100px",
        backgroundPosition: "0 0, 50px 50px",
      }}
    >
      {/* Sun */}
      <div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full z-10 cursor-pointer"
        style={{
          width: `${80 * scaledSize}px`, 
          height: `${80 * scaledSize}px`,
          background: "radial-gradient(circle, #ff9d00, #ff4500)",
          boxShadow: "0 0 60px #ff9d00",
        }}
        onClick={() => planets && planets[0] && handlePlanetClick(planets[0].id, planets[0].name)}
      ></div>
      
      {!isLoading && planets && planets.map((planet, index) => {
        if (planet.isSun) return null; // Skip the sun as we already rendered it
        
        const orbitSize = (100 + index * 60) * scaledSize;
        const planetSize = Math.max(
          10 * scaledSize, 
          planet.diameter / (planet.name === 'Jupiter' || planet.name === 'Saturn' ? 10000 : 1000) * scaledSize
        );
        
        // Calculate animation duration based on orbital period
        const orbitDuration = 10 + (index * 5);
        
        return (
          <div key={planet.id}>
            {/* Orbit path */}
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: `${orbitSize * 2}px`,
                height: `${orbitSize * 2}px`,
                border: "1px dashed rgba(255,255,255,0.2)",
              }}
            ></div>
            
            {/* Planet orbit */}
            <div 
              className="absolute top-1/2 left-1/2 origin-center"
              style={{
                animation: `orbit ${orbitDuration}s linear infinite`,
                transformOrigin: "center center",
              }}
            >
              {/* Planet */}
              <div 
                className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer"
                style={{
                  width: `${planetSize}px`,
                  height: `${planetSize}px`,
                  backgroundColor: planet.color,
                  transform: `translate(${orbitSize}px, 0)`,
                  transition: "all 0.3s ease",
                  boxShadow: "0 0 0 0 rgba(255,255,255,0)",
                  // Special case for Saturn
                  position: "relative",
                }}
                onClick={() => handlePlanetClick(planet.id, planet.name)}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = "0 0 15px 5px rgba(255,255,255,0.3)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = "0 0 0 0 rgba(255,255,255,0)";
                }}
              >
                {/* Saturn rings */}
                {planet.name === 'Saturn' && (
                  <div
                    className="absolute rounded-full -rotate-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      width: `${planetSize * 1.4}px`,
                      height: `${planetSize * 0.3}px`,
                      backgroundColor: "rgba(230, 199, 115, 0.6)",
                    }}
                  ></div>
                )}
              </div>
            </div>
          </div>
        );
      })}
      
      {/* Instructions overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-[#1a237e]/70 backdrop-blur-sm text-white p-3 rounded-lg text-sm">
        <p>Click on any planet to learn more about it. Use mouse wheel to zoom in/out.</p>
      </div>
    </div>
  );
}
