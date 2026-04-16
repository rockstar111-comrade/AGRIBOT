import { db } from "./db";
import { chatHistory, diseaseDetections, users } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export class DatabaseStorage {
  async getUser(id: number) {
    return db.select().from(users).where(eq(users.id, id)).then(r => r[0]);
  }

  async getUserByUsername(username: string) {
    return db.select().from(users).where(eq(users.username, username)).then(r => r[0]);
  }

  async createUser(data: any) {
    return db.insert(users).values(data).returning().then(r => r[0]);
  }

  async getChatHistory(userId: number) {
    return db
      .select()
      .from(chatHistory)
      .where(eq(chatHistory.userId, userId))
      .orderBy(desc(chatHistory.timestamp));
  }

  async createChatMessage(data: {
    userId: number;
    role: "user" | "assistant";
    content: string;
    language?: string;
  }) {
    await db.insert(chatHistory).values(data);
  }

  async getDiseaseHistory(userId: number) {
    return db
      .select()
      .from(diseaseDetections)
      .where(eq(diseaseDetections.userId, userId))
      .orderBy(desc(diseaseDetections.timestamp));
  }

  async createDiseaseDetection(data: any) {
    await db.insert(diseaseDetections).values(data);
  }
}

export const storage = new DatabaseStorage();
