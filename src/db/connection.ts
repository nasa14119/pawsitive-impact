import { connect, Connection } from "mongoose";
const DB_URL = import.meta.env.DB_URL;
let cached: any = globalThis.mongoose;
if (!cached) {
  cached = globalThis.mongoose = { conn: null, promise: null };
}
export async function connectDB(): Promise<Connection> {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = await connect(DB_URL).then((conn) => conn.connection);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
