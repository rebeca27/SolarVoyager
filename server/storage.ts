import { 
  planets, 
  type Planet, 
  type InsertPlanet,
  planetFeatures,
  type PlanetFeature,
  type InsertPlanetFeature,
  planetFacts,
  type PlanetFact,
  type InsertPlanetFact,
  users, 
  type User, 
  type InsertUser 
} from "@shared/schema";

// modify the interface with any CRUD methods
// you might need
export interface IStorage {
  // Original user methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Planet methods
  getPlanets(): Promise<Planet[]>;
  getPlanet(id: number): Promise<Planet | undefined>;
  getPlanetByName(name: string): Promise<Planet | undefined>;
  createPlanet(planet: InsertPlanet): Promise<Planet>;
  
  // Planet feature methods
  getPlanetFeatures(planetId: number): Promise<PlanetFeature[]>;
  createPlanetFeature(feature: InsertPlanetFeature): Promise<PlanetFeature>;
  
  // Planet fact methods
  getPlanetFacts(planetId: number): Promise<PlanetFact[]>;
  createPlanetFact(fact: InsertPlanetFact): Promise<PlanetFact>;
  
  // Initialize data
  initializeData(): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private planetsData: Map<number, Planet>;
  private planetFeaturesData: Map<number, PlanetFeature[]>;
  private planetFactsData: Map<number, PlanetFact[]>;
  
  private currentUserId: number;
  private currentPlanetId: number;
  private currentFeatureId: number;
  private currentFactId: number;

  constructor() {
    this.users = new Map();
    this.planetsData = new Map();
    this.planetFeaturesData = new Map();
    this.planetFactsData = new Map();
    
    this.currentUserId = 1;
    this.currentPlanetId = 1;
    this.currentFeatureId = 1;
    this.currentFactId = 1;
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Planet methods
  async getPlanets(): Promise<Planet[]> {
    return Array.from(this.planetsData.values()).sort((a, b) => a.orderFromSun - b.orderFromSun);
  }
  
  async getPlanet(id: number): Promise<Planet | undefined> {
    return this.planetsData.get(id);
  }
  
  async getPlanetByName(name: string): Promise<Planet | undefined> {
    return Array.from(this.planetsData.values()).find(
      (planet) => planet.name.toLowerCase() === name.toLowerCase() || planet.englishName.toLowerCase() === name.toLowerCase()
    );
  }
  
  async createPlanet(insertPlanet: InsertPlanet): Promise<Planet> {
    const id = this.currentPlanetId++;
    const planet: Planet = { ...insertPlanet, id };
    this.planetsData.set(id, planet);
    return planet;
  }
  
  // Planet feature methods
  async getPlanetFeatures(planetId: number): Promise<PlanetFeature[]> {
    return this.planetFeaturesData.get(planetId) || [];
  }
  
  async createPlanetFeature(insertFeature: InsertPlanetFeature): Promise<PlanetFeature> {
    const id = this.currentFeatureId++;
    const feature: PlanetFeature = { ...insertFeature, id };
    
    const planetFeatures = this.planetFeaturesData.get(feature.planetId) || [];
    planetFeatures.push(feature);
    this.planetFeaturesData.set(feature.planetId, planetFeatures);
    
    return feature;
  }
  
  // Planet fact methods
  async getPlanetFacts(planetId: number): Promise<PlanetFact[]> {
    return this.planetFactsData.get(planetId) || [];
  }
  
  async createPlanetFact(insertFact: InsertPlanetFact): Promise<PlanetFact> {
    const id = this.currentFactId++;
    const fact: PlanetFact = { ...insertFact, id };
    
    const planetFacts = this.planetFactsData.get(fact.planetId) || [];
    planetFacts.push(fact);
    this.planetFactsData.set(fact.planetId, planetFacts);
    
    return fact;
  }
  
  // Initialize data
  async initializeData(): Promise<void> {
    // Add Sun
    const sun = await this.createPlanet({
      name: 'Sun',
      englishName: 'Sun',
      color: '#ff9d00',
      distanceFromSun: 0,
      diameter: 1392700,
      mass: 333000,
      dayLength: 27, // Solar rotation period at equator
      yearLength: 0,
      temperature: '5500°C (surface)',
      moons: 0,
      description: 'The Sun is the star at the center of our Solar System. It is a nearly perfect sphere of hot plasma, heated to incandescence by nuclear fusion reactions in its core.',
      composition: 'The Sun is composed of hydrogen (73%) and helium (25%) with trace amounts of other elements.',
      isSun: true,
      orderFromSun: 0
    });
    
    // Add Sun features
    await this.createPlanetFeature({ planetId: sun.id, feature: 'Massive magnetic field that causes solar flares and sunspots' });
    await this.createPlanetFeature({ planetId: sun.id, feature: 'Produces energy through nuclear fusion of hydrogen into helium' });
    await this.createPlanetFeature({ planetId: sun.id, feature: 'Accounts for 99.86% of the mass in the Solar System' });
    await this.createPlanetFeature({ planetId: sun.id, feature: 'Has a layered structure: core, radiative zone, and convective zone' });
    
    // Add Sun facts
    await this.createPlanetFact({ planetId: sun.id, label: 'Age', value: '4.6 billion years' });
    await this.createPlanetFact({ planetId: sun.id, label: 'Type', value: 'G-type main-sequence star' });
    await this.createPlanetFact({ planetId: sun.id, label: 'Diameter', value: '1,392,700 km' });
    await this.createPlanetFact({ planetId: sun.id, label: 'Core Temperature', value: '15 million °C' });
    await this.createPlanetFact({ planetId: sun.id, label: 'Mass', value: '1.989 × 10^30 kg' });
    
    // Add Mercury
    const mercury = await this.createPlanet({
      name: 'Mercury',
      englishName: 'Mercury',
      color: '#8a8a8a',
      distanceFromSun: 0.39,
      diameter: 4880,
      mass: 0.055,
      dayLength: 176,
      yearLength: 88,
      temperature: '-173°C to 427°C',
      moons: 0,
      description: 'The smallest and innermost planet in the Solar System, Mercury has a rocky surface covered in craters similar to our Moon.',
      composition: 'Mercury has a large metallic core and a thin silicate mantle and crust.',
      isSun: false,
      orderFromSun: 1
    });
    
    // Add Mercury features
    await this.createPlanetFeature({ planetId: mercury.id, feature: 'Extreme temperature variations' });
    await this.createPlanetFeature({ planetId: mercury.id, feature: 'No atmosphere to speak of' });
    await this.createPlanetFeature({ planetId: mercury.id, feature: 'Heavily cratered surface' });
    await this.createPlanetFeature({ planetId: mercury.id, feature: 'Has ice in permanently shadowed craters at the poles' });
    
    // Add Mercury facts
    await this.createPlanetFact({ planetId: mercury.id, label: 'Distance from Sun', value: '0.39 AU (58 million km)' });
    await this.createPlanetFact({ planetId: mercury.id, label: 'Diameter', value: '4,880 km' });
    await this.createPlanetFact({ planetId: mercury.id, label: 'Day Length', value: '176 Earth days' });
    await this.createPlanetFact({ planetId: mercury.id, label: 'Year Length', value: '88 Earth days' });
    await this.createPlanetFact({ planetId: mercury.id, label: 'Temperature', value: '-173°C to 427°C' });
    
    // Add Venus
    const venus = await this.createPlanet({
      name: 'Venus',
      englishName: 'Venus',
      color: '#e6bb4d',
      distanceFromSun: 0.72,
      diameter: 12104,
      mass: 0.815,
      dayLength: 243,
      yearLength: 225,
      temperature: '462°C (average)',
      moons: 0,
      description: 'Venus is the hottest planet in our solar system due to a runaway greenhouse effect. It\'s sometimes called Earth\'s "sister planet" because of their similar size.',
      composition: 'Venus has a thick atmosphere composed primarily of carbon dioxide with clouds of sulfuric acid.',
      isSun: false,
      orderFromSun: 2
    });
    
    // Add Venus features
    await this.createPlanetFeature({ planetId: venus.id, feature: 'Rotates backward compared to other planets' });
    await this.createPlanetFeature({ planetId: venus.id, feature: 'Toxic atmosphere of CO2 and sulfuric acid' });
    await this.createPlanetFeature({ planetId: venus.id, feature: 'Surface pressure 92 times that of Earth' });
    await this.createPlanetFeature({ planetId: venus.id, feature: 'Covered in volcanic features' });
    
    // Add Venus facts
    await this.createPlanetFact({ planetId: venus.id, label: 'Distance from Sun', value: '0.72 AU (108 million km)' });
    await this.createPlanetFact({ planetId: venus.id, label: 'Diameter', value: '12,104 km' });
    await this.createPlanetFact({ planetId: venus.id, label: 'Day Length', value: '243 Earth days' });
    await this.createPlanetFact({ planetId: venus.id, label: 'Year Length', value: '225 Earth days' });
    await this.createPlanetFact({ planetId: venus.id, label: 'Temperature', value: '462°C (average)' });
    
    // Add Earth
    const earth = await this.createPlanet({
      name: 'Earth',
      englishName: 'Earth',
      color: '#2196f3',
      distanceFromSun: 1.0,
      diameter: 12742,
      mass: 1.0,
      dayLength: 1,
      yearLength: 365.25,
      temperature: '-88°C to 58°C',
      moons: 1,
      description: 'Our home planet is the third planet from the Sun and the only astronomical object known to harbor life.',
      composition: 'Earth has a nitrogen-oxygen atmosphere, with a core of molten iron, a mantle of semi-solid rock, and a thin outer crust.',
      isSun: false,
      orderFromSun: 3
    });
    
    // Add Earth features
    await this.createPlanetFeature({ planetId: earth.id, feature: '71% of surface covered by water' });
    await this.createPlanetFeature({ planetId: earth.id, feature: 'Only planet known to support life' });
    await this.createPlanetFeature({ planetId: earth.id, feature: 'Has one natural satellite (the Moon)' });
    await this.createPlanetFeature({ planetId: earth.id, feature: 'Protected by magnetic field and ozone layer' });
    
    // Add Earth facts
    await this.createPlanetFact({ planetId: earth.id, label: 'Distance from Sun', value: '1 AU (149.6 million km)' });
    await this.createPlanetFact({ planetId: earth.id, label: 'Diameter', value: '12,742 km' });
    await this.createPlanetFact({ planetId: earth.id, label: 'Day Length', value: '24 hours' });
    await this.createPlanetFact({ planetId: earth.id, label: 'Year Length', value: '365.25 days' });
    await this.createPlanetFact({ planetId: earth.id, label: 'Temperature', value: '-88°C to 58°C' });
    
    // Add Mars
    const mars = await this.createPlanet({
      name: 'Mars',
      englishName: 'Mars',
      color: '#d32f2f',
      distanceFromSun: 1.52,
      diameter: 6779,
      mass: 0.107,
      dayLength: 1.03,
      yearLength: 687,
      temperature: '-153°C to 20°C',
      moons: 2,
      description: 'Known as the Red Planet due to iron oxide (rust) on its surface, Mars is a cold desert world with signs of ancient water activity.',
      composition: 'Mars has a thin atmosphere of carbon dioxide, with a surface composed of iron oxide dust and rocks.',
      isSun: false,
      orderFromSun: 4
    });
    
    // Add Mars features
    await this.createPlanetFeature({ planetId: mars.id, feature: 'Home to Olympus Mons, largest volcano in the solar system' });
    await this.createPlanetFeature({ planetId: mars.id, feature: 'Has polar ice caps of water and CO2 ice' });
    await this.createPlanetFeature({ planetId: mars.id, feature: 'Evidence of ancient rivers and lakes' });
    await this.createPlanetFeature({ planetId: mars.id, feature: 'Has two small moons: Phobos and Deimos' });
    
    // Add Mars facts
    await this.createPlanetFact({ planetId: mars.id, label: 'Distance from Sun', value: '1.52 AU (228 million km)' });
    await this.createPlanetFact({ planetId: mars.id, label: 'Diameter', value: '6,779 km' });
    await this.createPlanetFact({ planetId: mars.id, label: 'Day Length', value: '24.6 hours' });
    await this.createPlanetFact({ planetId: mars.id, label: 'Year Length', value: '687 Earth days' });
    await this.createPlanetFact({ planetId: mars.id, label: 'Temperature', value: '-153°C to 20°C' });
    
    // Add Jupiter
    const jupiter = await this.createPlanet({
      name: 'Jupiter',
      englishName: 'Jupiter',
      color: '#e0a951',
      distanceFromSun: 5.2,
      diameter: 139820,
      mass: 317.8,
      dayLength: 0.41,
      yearLength: 4332.59,
      temperature: '-108°C (cloud top)',
      moons: 79,
      description: 'Jupiter is the largest planet in our solar system and is primarily composed of hydrogen and helium. It\'s famous for its Great Red Spot, a giant storm.',
      composition: 'Jupiter is a gas giant composed primarily of hydrogen and helium, with no solid surface.',
      isSun: false,
      orderFromSun: 5
    });
    
    // Add Jupiter features
    await this.createPlanetFeature({ planetId: jupiter.id, feature: 'Great Red Spot - a storm larger than Earth' });
    await this.createPlanetFeature({ planetId: jupiter.id, feature: 'Strong magnetic field and radiation belts' });
    await this.createPlanetFeature({ planetId: jupiter.id, feature: 'Has at least 79 moons' });
    await this.createPlanetFeature({ planetId: jupiter.id, feature: 'Faint ring system' });
    
    // Add Jupiter facts
    await this.createPlanetFact({ planetId: jupiter.id, label: 'Distance from Sun', value: '5.2 AU (778 million km)' });
    await this.createPlanetFact({ planetId: jupiter.id, label: 'Diameter', value: '139,820 km' });
    await this.createPlanetFact({ planetId: jupiter.id, label: 'Day Length', value: '9.93 hours' });
    await this.createPlanetFact({ planetId: jupiter.id, label: 'Year Length', value: '11.86 Earth years' });
    await this.createPlanetFact({ planetId: jupiter.id, label: 'Temperature', value: '-108°C (cloud top)' });
    
    // Add Saturn
    const saturn = await this.createPlanet({
      name: 'Saturn',
      englishName: 'Saturn',
      color: '#e6c773',
      distanceFromSun: 9.58,
      diameter: 116460,
      mass: 95.2,
      dayLength: 0.45,
      yearLength: 10759.22,
      temperature: '-138°C (cloud top)',
      moons: 82,
      description: 'Saturn is famous for its spectacular ring system and is the second-largest planet in our solar system.',
      composition: 'Like Jupiter, Saturn is a gas giant composed primarily of hydrogen and helium.',
      isSun: false,
      orderFromSun: 6
    });
    
    // Add Saturn features
    await this.createPlanetFeature({ planetId: saturn.id, feature: 'Most extensive ring system of any planet' });
    await this.createPlanetFeature({ planetId: saturn.id, feature: 'Lowest density of all planets (would float in water)' });
    await this.createPlanetFeature({ planetId: saturn.id, feature: 'Has at least 82 moons, including Titan' });
    await this.createPlanetFeature({ planetId: saturn.id, feature: 'Powerful storms and hexagonal cloud pattern at north pole' });
    
    // Add Saturn facts
    await this.createPlanetFact({ planetId: saturn.id, label: 'Distance from Sun', value: '9.58 AU (1.4 billion km)' });
    await this.createPlanetFact({ planetId: saturn.id, label: 'Diameter', value: '116,460 km' });
    await this.createPlanetFact({ planetId: saturn.id, label: 'Day Length', value: '10.7 hours' });
    await this.createPlanetFact({ planetId: saturn.id, label: 'Year Length', value: '29.46 Earth years' });
    await this.createPlanetFact({ planetId: saturn.id, label: 'Temperature', value: '-138°C (cloud top)' });
    
    // Add Uranus
    const uranus = await this.createPlanet({
      name: 'Uranus',
      englishName: 'Uranus',
      color: '#64b5f6',
      distanceFromSun: 19.22,
      diameter: 50724,
      mass: 14.5,
      dayLength: 0.72,
      yearLength: 30688.5,
      temperature: '-195°C (cloud top)',
      moons: 27,
      description: 'Uranus is the seventh planet from the Sun and rotates on its side, likely due to a massive collision in its past.',
      composition: 'Uranus is an ice giant with an atmosphere of hydrogen, helium and methane, surrounding a core of rock and ice.',
      isSun: false,
      orderFromSun: 7
    });
    
    // Add Uranus features
    await this.createPlanetFeature({ planetId: uranus.id, feature: 'Rotates on its side with an axial tilt of 98 degrees' });
    await this.createPlanetFeature({ planetId: uranus.id, feature: 'Appears blue-green due to methane in atmosphere' });
    await this.createPlanetFeature({ planetId: uranus.id, feature: 'Has 13 faint rings and 27 known moons' });
    await this.createPlanetFeature({ planetId: uranus.id, feature: 'Coldest planetary atmosphere in the solar system' });
    
    // Add Uranus facts
    await this.createPlanetFact({ planetId: uranus.id, label: 'Distance from Sun', value: '19.22 AU (2.9 billion km)' });
    await this.createPlanetFact({ planetId: uranus.id, label: 'Diameter', value: '50,724 km' });
    await this.createPlanetFact({ planetId: uranus.id, label: 'Day Length', value: '17.24 hours' });
    await this.createPlanetFact({ planetId: uranus.id, label: 'Year Length', value: '84.01 Earth years' });
    await this.createPlanetFact({ planetId: uranus.id, label: 'Temperature', value: '-195°C (cloud top)' });
    
    // Add Neptune
    const neptune = await this.createPlanet({
      name: 'Neptune',
      englishName: 'Neptune',
      color: '#1565c0',
      distanceFromSun: 30.05,
      diameter: 49244,
      mass: 17.1,
      dayLength: 0.67,
      yearLength: 60195,
      temperature: '-200°C (cloud top)',
      moons: 14,
      description: 'Neptune is the eighth and most distant planet from the Sun. It\'s known for its deep blue color and powerful storms.',
      composition: 'Neptune is an ice giant similar to Uranus, with hydrogen, helium and methane in its atmosphere.',
      isSun: false,
      orderFromSun: 8
    });
    
    // Add Neptune features
    await this.createPlanetFeature({ planetId: neptune.id, feature: 'Great Dark Spot - a storm similar to Jupiter\'s Great Red Spot' });
    await this.createPlanetFeature({ planetId: neptune.id, feature: 'Fastest winds in the solar system (up to 2,100 km/h)' });
    await this.createPlanetFeature({ planetId: neptune.id, feature: 'Has 14 known moons, including Triton' });
    await this.createPlanetFeature({ planetId: neptune.id, feature: 'Has faint and unusual rings' });
    
    // Add Neptune facts
    await this.createPlanetFact({ planetId: neptune.id, label: 'Distance from Sun', value: '30.05 AU (4.5 billion km)' });
    await this.createPlanetFact({ planetId: neptune.id, label: 'Diameter', value: '49,244 km' });
    await this.createPlanetFact({ planetId: neptune.id, label: 'Day Length', value: '16.11 hours' });
    await this.createPlanetFact({ planetId: neptune.id, label: 'Year Length', value: '164.8 Earth years' });
    await this.createPlanetFact({ planetId: neptune.id, label: 'Temperature', value: '-200°C (cloud top)' });
  }
}

export const storage = new MemStorage();
