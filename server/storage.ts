import { db } from "./db";
import {
  contactSubmissions,
  type CreateContactSubmissionRequest,
  type ContactSubmissionResponse
} from "@shared/schema";

export interface IStorage {
  createContactSubmission(submission: CreateContactSubmissionRequest): Promise<ContactSubmissionResponse>;
}

export class DatabaseStorage implements IStorage {
  async createContactSubmission(submission: CreateContactSubmissionRequest): Promise<ContactSubmissionResponse> {
    const [created] = await db.insert(contactSubmissions).values(submission).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
