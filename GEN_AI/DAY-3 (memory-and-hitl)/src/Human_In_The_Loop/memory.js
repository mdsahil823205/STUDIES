import { MemorySaver } from "@langchain/langgraph";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
import { MongoClient } from "mongodb";
// inbuilt memory with memorySaver() for development purpose not for production aur yeh state ko pc ka ram main store karta hai aur jaise hi server restart hota hai toh memory clear ho jaati hai local testing ke liye best maana jaata hai
export const inbuiltCheckpointer = new MemorySaver();

// database memory with mongoDb 
// Production apps mein server restart ya scaling ke baad bhi chat history safe rakhne ke liye hum MongoDB checkpointer use karte hain.
const client = new MongoClient(process.env.MONGO_URI);
export const dbCheckpointer = new MongoDBSaver({
    client,
    dbName: "agentDataBase",
});
