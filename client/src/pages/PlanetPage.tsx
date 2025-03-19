import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Planet } from "@shared/schema";
import PlanetDetail from "@/components/PlanetDetail";
import PlanetComparison from "@/components/PlanetComparison";
import { Skeleton } from "@/components/ui/skeleton";

export default function PlanetPage() {
  const { name } = useParams<{ name: string }>();
  
  // Check if the planet exists
  const { data: planet, isLoading } = useQuery<Planet>({
    queryKey: ['/api/planets/name', name],
    queryFn: () => fetch(`/api/planets/name/${name}`).then(res => {
      if (!res.ok) throw new Error('Planet not found');
      return res.json();
    }),
    retry: false,
    useErrorBoundary: false,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <Skeleton className="h-12 w-48 mb-6" />
        <Skeleton className="h-[400px] w-full rounded-lg mb-10" />
        <Skeleton className="h-[300px] w-full rounded-lg" />
      </div>
    );
  }

  if (!planet) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-[#1a237e]/10 rounded-lg p-6">
          <h2 className="text-3xl font-['Space_Grotesk'] font-bold mb-6">Planet Not Found</h2>
          <p>We couldn't find information about "{name}". Please check the planet name and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <PlanetDetail planetName={name} />
      <PlanetComparison />
    </div>
  );
}
