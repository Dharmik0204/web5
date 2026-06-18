import mongoose from "mongoose";

let memoryServer = null;

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  const allowMemoryDb = process.env.ALLOW_MEMORY_DB === "true";

  if (!mongoUri && !allowMemoryDb) {
    throw new Error("MONGO_URI is missing in server/.env file");
  }

  const options = {
    dbName: process.env.MONGO_DB_NAME || "college_management",
    serverSelectionTimeoutMS: 5000,
  };

  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, options);
      console.log("MongoDB connected");
      return;
    } catch (error) {
      const refused = error.message.includes("ECONNREFUSED");
      if (!allowMemoryDb || !refused) {
        if (refused) {
          throw new Error(
            "MongoDB is not running. Set ALLOW_MEMORY_DB=true in server/.env for local dev, or start MongoDB."
          );
        }
        throw error;
      }
      console.warn("Local MongoDB unavailable, starting in-memory database...");
    }
  }

  const { MongoMemoryServer } = await import("mongodb-memory-server");
  memoryServer = await MongoMemoryServer.create();
  await mongoose.connect(memoryServer.getUri(), options);
  console.log("In-memory MongoDB connected (development mode)");
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};
