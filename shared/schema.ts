import { pgTable, text, serial, integer, boolean, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users schema (maintaining from the original)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Planets schema
export const planets = pgTable("planets", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  englishName: text("englishName").notNull(),
  color: text("color").notNull(),
  distanceFromSun: doublePrecision("distanceFromSun").notNull(), // in AU
  diameter: doublePrecision("diameter").notNull(), // in km
  mass: doublePrecision("mass").notNull(), // Earth = 1
  dayLength: doublePrecision("dayLength").notNull(), // in Earth days
  yearLength: doublePrecision("yearLength").notNull(), // in Earth days/years
  temperature: text("temperature").notNull(), // Temperature range or average in Celsius
  moons: integer("moons").notNull(),
  description: text("description").notNull(),
  composition: text("composition").notNull(),
  isSun: boolean("isSun").default(false),
  orderFromSun: integer("orderFromSun").notNull(),
});

export const insertPlanetSchema = createInsertSchema(planets).omit({
  id: true,
});

export type InsertPlanet = z.infer<typeof insertPlanetSchema>;
export type Planet = typeof planets.$inferSelect;

// Planet Features schema
export const planetFeatures = pgTable("planet_features", {
  id: serial("id").primaryKey(),
  planetId: integer("planetId").notNull(),
  feature: text("feature").notNull(),
});

export const insertPlanetFeatureSchema = createInsertSchema(planetFeatures).omit({
  id: true,
});

export type InsertPlanetFeature = z.infer<typeof insertPlanetFeatureSchema>;
export type PlanetFeature = typeof planetFeatures.$inferSelect;

// Planet Facts schema
export const planetFacts = pgTable("planet_facts", {
  id: serial("id").primaryKey(),
  planetId: integer("planetId").notNull(),
  label: text("label").notNull(),
  value: text("value").notNull(),
});

export const insertPlanetFactSchema = createInsertSchema(planetFacts).omit({
  id: true,
});

export type InsertPlanetFact = z.infer<typeof insertPlanetFactSchema>;
export type PlanetFact = typeof planetFacts.$inferSelect;
