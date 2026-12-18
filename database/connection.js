import "dotenv/config";
import { MongoClient } from "mongodb";

const url = process.env.MONGODB_URI || "mongodb://localhost:27017";

const client = new MongoClient(url);

const dbName = "app_data";

const db = client.db(dbName);

export default {
  forum_names: db.collection("forum_name"),
  user_names: db.collection("user_names"),
};