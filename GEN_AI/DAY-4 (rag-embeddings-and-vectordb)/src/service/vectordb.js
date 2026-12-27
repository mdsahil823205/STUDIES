import dotenv from "dotenv"
dotenv.config()
import { MongoClient } from "mongodb";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import embeddings from "./embedding.js";

export const client = new MongoClient(process.env.MONGODB_ATLAS_URI)
const collection = client.db(process.env.MONGODB_ATLAS_DB_NAME)
    .collection(process.env.MONGODB_ATLAS_COLLECTION_NAME)

const vectorStore = new MongoDBAtlasVectorSearch(embeddings, {
    collection: collection,
    indexName: "groceryindex",
    textKey: "text",
    embeddingKey: "embedding",
});

export default vectorStore