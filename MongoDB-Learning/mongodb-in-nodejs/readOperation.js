
import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1:27017/");

await client.connect();
// console.log(await db.listCollections().toArray());

const db = client.db("todoApp"); // select the database

const collection = db.collection('todos');
//Read operation
const todosData = await collection.find().toArray()
// const todosData = await collection.find({title:"Task 10"}).toArray()
console.log(todosData)
client.close()