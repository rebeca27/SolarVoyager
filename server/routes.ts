import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize data
  await storage.initializeData();
  
  // API route for getting all planets
  app.get('/api/planets', async (req, res) => {
    try {
      const planets = await storage.getPlanets();
      res.json(planets);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching planets' });
    }
  });
  
  // API route for getting a specific planet by ID
  app.get('/api/planets/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Invalid planet ID' });
      }
      
      const planet = await storage.getPlanet(id);
      if (!planet) {
        return res.status(404).json({ message: 'Planet not found' });
      }
      
      const features = await storage.getPlanetFeatures(id);
      const facts = await storage.getPlanetFacts(id);
      
      res.json({
        ...planet,
        features,
        facts
      });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching planet details' });
    }
  });
  
  // API route for getting a specific planet by name
  app.get('/api/planets/name/:name', async (req, res) => {
    try {
      const name = req.params.name;
      const planet = await storage.getPlanetByName(name);
      
      if (!planet) {
        return res.status(404).json({ message: 'Planet not found' });
      }
      
      const features = await storage.getPlanetFeatures(planet.id);
      const facts = await storage.getPlanetFacts(planet.id);
      
      res.json({
        ...planet,
        features,
        facts
      });
    } catch (error) {
      res.status(500).json({ message: 'Error fetching planet details' });
    }
  });
  
  // API route for searching planets
  app.get('/api/search', async (req, res) => {
    try {
      const query = (req.query.q as string || '').toLowerCase();
      
      if (!query) {
        return res.status(400).json({ message: 'Search query is required' });
      }
      
      const planets = await storage.getPlanets();
      const results = planets.filter(planet => 
        planet.name.toLowerCase().includes(query) || 
        planet.englishName.toLowerCase().includes(query) ||
        planet.description.toLowerCase().includes(query)
      );
      
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: 'Error searching planets' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
