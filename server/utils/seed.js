import dotenv from "dotenv";
import { connectDB, disconnectDB } from "../config/db.js";
import { runSeed } from "./seedData.js";

dotenv.config();

const seed = async () => {
  await connectDB();
  await runSeed();
  await disconnectDB();
  process.exit(0);
};

seed().catch(async (err) => {
  console.error(err);
  await disconnectDB();
  process.exit(1);
});
