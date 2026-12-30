import mongoose from "mongoose";

/**
 * Connect to MongoDB using Mongoose.
 * The URI comes from server/.env (MONGODB_URI).
 */
export async function connectDB(uri) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 8000,
  });
  console.log(`✅ MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  return mongoose.connection;
}

export function dbState() {
  // 0 disconnected · 1 connected · 2 connecting · 3 disconnecting
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  return states[mongoose.connection.readyState] ?? "unknown";
}
