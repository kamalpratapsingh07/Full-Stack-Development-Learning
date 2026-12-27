
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1:27017/");

await client.connect();

const db = client.db('todoApp'); //select database

const collection = await db.collection("todos")

const a = await collection.updateOne({_id: new ObjectId("6b2bb61465e1e8fd52b38e41")}, {$unset:{title:"Task 10"}});  // delete single property

console.log(a);

client.close()