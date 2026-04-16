// import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
// import { createInsertSchema } from "drizzle-zod";
// import { z } from "zod";

// /* ================= USERS ================= */

// export const users = pgTable("users", {
//   id: serial("id").primaryKey(),
//   username: text("username").notNull().unique(),
//   password: text("password").notNull(),
// });

// /* ================= CHAT ================= */

// export const chatHistory = pgTable("chat_history", {
//   id: serial("id").primaryKey(),
//   userId: integer("user_id").notNull(),
//   role: text("role").notNull(), // user | assistant
//   content: text("content").notNull(),
//   language: text("language").default("en"),
//   timestamp: timestamp("timestamp").defaultNow(),
// });

// /* ================= DISEASE ================= */

// export const diseaseDetections = pgTable("disease_detections", {
//   id: serial("id").primaryKey(),
//   userId: integer("user_id").notNull(),
//   imageUrl: text("image_url").notNull(),
//   diseaseName: text("disease_name").notNull(),
//   confidence: integer("confidence"),
//   treatment: text("treatment").notNull(),
//   timestamp: timestamp("timestamp").defaultNow(),
// });

// /* ================= ZOD ================= */

// export const insertUserSchema = createInsertSchema(users).omit({ id: true });
// export const insertChatSchema = createInsertSchema(chatHistory).omit({
//   id: true,
//   timestamp: true,
// });
// export const insertDiseaseSchema = createInsertSchema(diseaseDetections).omit({
//   id: true,
//   timestamp: true,
// });

// /* ================= TYPES ================= */

// export type User = typeof users.$inferSelect;
// export type InsertUser = z.infer<typeof insertUserSchema>;
// export type ChatMessage = typeof chatHistory.$inferSelect;
// export type InsertChatMessage = z.infer<typeof insertChatSchema>;
// export type DiseaseDetection = typeof diseaseDetections.$inferSelect;



import {
  pgTable,
  text,
  serial,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

/* ================= USERS ================= */

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

/* ================= CHAT HISTORY ================= */

export const chatHistory = pgTable("chat_history", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  role: text("role").notNull(), // "user" | "assistant"
  content: text("content").notNull(),
  language: text("language").default("English"),
  timestamp: timestamp("timestamp").defaultNow(),
});

/* ================= DISEASE ================= */

export const diseaseDetections = pgTable("disease_detections", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  imageUrl: text("image_url").notNull(),
  diseaseName: text("disease_name").notNull(),
  confidence: integer("confidence"),
  treatment: text("treatment").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

/* ================= ZOD SCHEMAS ================= */

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertChatSchema = createInsertSchema(chatHistory).omit({
  id: true,
  timestamp: true,
});

export const insertDiseaseSchema = createInsertSchema(
  diseaseDetections
).omit({
  id: true,
  timestamp: true,
});

/* ================= TYPES ================= */

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type ChatMessage = typeof chatHistory.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatSchema>;

export type DiseaseDetection = typeof diseaseDetections.$inferSelect;
export type InsertDiseaseDetection = z.infer<typeof insertDiseaseSchema>;
