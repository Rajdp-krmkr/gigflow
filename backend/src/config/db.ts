import mongoose from "mongoose";
import { env } from "./env";

export const connectDatabase = async (): Promise<boolean> => {
  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 5000
    });

    console.log("MongoDB connected successfully");
    return true;
  } catch (error) {
    console.error(
      "MongoDB connection failed. Check MONGO_URI and make sure your Atlas IP is whitelisted or use a local MongoDB instance.",
      error instanceof Error ? error.message : error
    );
    return false;
  }
};
