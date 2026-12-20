import { MemorySaver } from "@langchain/langgraph";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
import { MongoClient } from "mongodb";
// inbuilt memory with memorySaver()
export const inbuiltCheckpointer = new MemorySaver();

// database memory with mongoDb
const client = new MongoClient(process.env.MONGO_URI);
export const dbCheckpointer = new MongoDBSaver({
    client,
    dbName: "agentDataBase",
});
