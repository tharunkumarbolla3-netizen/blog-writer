import { MongoClient, type Db, type Collection } from "mongodb";
import type { Post } from "@shared/schema";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error(
    "MONGODB_URI must be set. Please provide your MongoDB connection string in the environment.",
  );
}

const mongoDbName = process.env.MONGODB_DB || "blog";

const client = new MongoClient(mongoUri);

// Re-use a single connection across the app
const clientPromise = client.connect();

export async function getDb(): Promise<Db> {
  const connectedClient = await clientPromise;
  return connectedClient.db(mongoDbName);
}

export async function getPostsCollection(): Promise<Collection<Post & { _id: any }>> {
  const db = await getDb();
  return db.collection<Post & { _id: any }>("posts");
}
