import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1:27017");

await client.connect()

const admin = client.db().admin()
const alldbs = await admin.listDatabases()

console.log(alldbs)

client.close()
