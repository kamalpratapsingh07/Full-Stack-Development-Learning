import { MongoClient } from "mongodb";

const client = new MongoClient('mongosh://127.0.0.1:27017')

await client.connect()

