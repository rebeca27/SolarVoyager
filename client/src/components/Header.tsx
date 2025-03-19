import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Planet } from "@shared/schema";

export default function Header() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const { toast } = useToast();

  // Query for search results
  const { data: searchResults, refetch } = useQuery<Planet[]>({
    queryKey: ['/api/search', searchQuery],
    queryFn: () => {
      if (!searchQuery.trim()) return [];
      return fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`).then(res => res.json());
    },
    enabled: false, // Don't run the query automatically
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      toast({
        title: "Search is empty",
        description: "Please enter a search term",
        variant: "destructive"
      });
      return;
    }
    
    try {
      await refetch();
      setIsSearchActive(true);
    } catch (error) {
      toast({
        title: "Search failed",
        description: "Failed to search. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <header className="bg-[#1a237e] shadow-lg">
      <div className="container mx-auto px-4 py-3 flex flex-col md:flex-row md:justify-between md:items-center">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <svg className="h-8 w-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="8"></circle>
              </svg>
              <h1 className="ml-2 text-2xl font-bold font-['Space_Grotesk'] text-white">SolarEdu</h1>
            </div>
          </Link>
          
          <button 
            className="md:hidden"
            onClick={() => setIsSearchActive(!isSearchActive)}
          >
            <Search className="h-6 w-6 text-white" />
          </button>
        </div>
        
        <div className={`${isSearchActive ? 'block' : 'hidden'} md:block mt-3 md:mt-0`}>
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
            <nav className="hidden md:block mb-3 md:mb-0">
              <Link href="/">
                <a className="px-3 py-2 text-white hover:text-yellow-300 transition duration-200">Home</a>
              </Link>
              <Link href="/#planets">
                <a className="px-3 py-2 text-white hover:text-yellow-300 transition duration-200">Planets</a>
              </Link>
              <Link href="/#comparison">
                <a className="px-3 py-2 text-white hover:text-yellow-300 transition duration-200">Comparison</a>
              </Link>
            </nav>
            
            <form onSubmit={handleSearch} className="flex items-center bg-[#263238]/40 rounded-full pl-3 pr-1 py-1">
              <Input
                type="text"
                placeholder="Search planets..."
                className="bg-transparent border-none shadow-none outline-none text-sm w-full md:w-64 focus-visible:ring-0 focus-visible:ring-offset-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button type="submit" size="icon" variant="ghost" className="bg-[#7b1fa2] hover:bg-[#7b1fa2]/80 text-white rounded-full p-1 ml-1 h-auto w-auto">
                <Search className="h-5 w-5" />
              </Button>
            </form>
          </div>
          
          {/* Search results dropdown */}
          {isSearchActive && searchResults && searchResults.length > 0 && (
            <div className="absolute z-10 mt-2 bg-[#263238] rounded-lg shadow-lg p-2 w-[calc(100%-2rem)] md:w-auto">
              <ul>
                {searchResults.map((planet) => (
                  <li key={planet.id}>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-black/20 rounded-md flex items-center"
                      onClick={() => {
                        setLocation(`/planets/${planet.name.toLowerCase()}`);
                        setIsSearchActive(false);
                      }}
                    >
                      <span 
                        className="h-3 w-3 rounded-full mr-2" 
                        style={{ backgroundColor: planet.color }}
                      ></span>
                      {planet.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
