import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Digital Signage Schema
export const digitalSigns = pgTable("digital_signs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  location: text("location").notNull(),
  status: text("status").notNull().default('normal'), // 'normal', 'hacked', 'offline'
  content: text("content").notNull().default('Welcome to Smart City'),
  lastUpdate: text("last_update").notNull().default(sql`NOW()`),
});

export const insertDigitalSignSchema = createInsertSchema(digitalSigns).pick({
  name: true,
  location: true,
  status: true,
  content: true,
});

export type InsertDigitalSign = z.infer<typeof insertDigitalSignSchema>;
export type DigitalSign = typeof digitalSigns.$inferSelect;
