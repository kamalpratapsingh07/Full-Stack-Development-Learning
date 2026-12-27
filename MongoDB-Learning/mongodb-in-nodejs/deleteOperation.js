
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1:27017/");

await client.connect();

const db = client.db('todoApp'); //select database

const collection = await db.collection("todos")

const a = await collection.deleteOne({_id: new ObjectId("6b2c887a8df0fbd4afc7dd09")});  // delete data using objectId

console.log(a);

client.close()