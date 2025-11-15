import { ObjectId } from "mongodb";
import { type Post, type InsertPost } from "@shared/schema";
import { getPostsCollection } from "./db";

export interface IStorage {
  // Post operations
  createPost(post: InsertPost): Promise<Post>;
  getPost(id: string): Promise<Post | undefined>;
  getAllPosts(): Promise<Post[]>;
  getPostsByCategory(category: string): Promise<Post[]>;
  searchPosts(query: string): Promise<Post[]>;
  filterPosts(category?: string, query?: string): Promise<Post[]>;
}

// Internal representation of a post document in MongoDB
interface MongoPostDoc extends InsertPost {
  _id: ObjectId;
  createdAt: Date;
}

function mapMongoDocToPost(doc: MongoPostDoc): Post {
  return {
    id: doc._id.toHexString(),
    title: doc.title,
    content: doc.content,
    excerpt: doc.excerpt,
    category: doc.category,
    tags: doc.tags,
    visibility: doc.visibility,
    image: doc.image ?? null,
    readTime: doc.readTime,
    createdAt: doc.createdAt,
  };
}

export class DbStorage implements IStorage {
  async createPost(insertPost: InsertPost): Promise<Post> {
    const collection = await getPostsCollection();

    const now = new Date();
    const doc: Omit<MongoPostDoc, "_id"> = {
      ...insertPost,
      visibility: insertPost.visibility ?? "public",
      tags: insertPost.tags ?? [],
      createdAt: now,
    };

    const result = await collection.insertOne(doc as any);
    const mongoDoc: MongoPostDoc = {
      ...(doc as any),
      _id: result.insertedId as ObjectId,
    };

    return mapMongoDocToPost(mongoDoc);
  }

  async getPost(id: string): Promise<Post | undefined> {
    const collection = await getPostsCollection();
    let objectId: ObjectId;
    try {
      objectId = new ObjectId(id);
    } catch {
      return undefined;
    }

    const doc = await collection.findOne({ _id: objectId } as any);
    if (!doc) return undefined;

    return mapMongoDocToPost(doc as MongoPostDoc);
  }

  async getAllPosts(): Promise<Post[]> {
    const collection = await getPostsCollection();
    const docs = await collection
      .find()
      .sort({ createdAt: -1 })
      .toArray();

    return docs.map((doc) => mapMongoDocToPost(doc as MongoPostDoc));
  }

  async getPostsByCategory(category: string): Promise<Post[]> {
    const collection = await getPostsCollection();
    const docs = await collection
      .find({ category })
      .sort({ createdAt: -1 })
      .toArray();

    return docs.map((doc) => mapMongoDocToPost(doc as MongoPostDoc));
  }

  async searchPosts(query: string): Promise<Post[]> {
    const collection = await getPostsCollection();
    const regex = new RegExp(query, "i");

    const docs = await collection
      .find({
        $or: [
          { title: regex },
          { excerpt: regex },
          { content: regex },
        ],
      })
      .sort({ createdAt: -1 })
      .toArray();

    return docs.map((doc) => mapMongoDocToPost(doc as MongoPostDoc));
  }

  async filterPosts(category?: string, query?: string): Promise<Post[]> {
    const collection = await getPostsCollection();
    const filter: any = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (query) {
      const regex = new RegExp(query, "i");
      filter.$or = [
        { title: regex },
        { excerpt: regex },
        { content: regex },
      ];
    }

    const docs = await collection
      .find(filter)
      .sort({ createdAt: -1 })
      .toArray();

    return docs.map((doc) => mapMongoDocToPost(doc as MongoPostDoc));
  }
}

export const storage = new DbStorage();
