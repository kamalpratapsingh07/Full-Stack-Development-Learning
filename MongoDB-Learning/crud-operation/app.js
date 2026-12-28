import { MongoClient, ObjectId } from "mongodb";
const client = new MongoClient('mongodb://127.0.0.1:27017');

    await client.connect();
    console.log('Connected to MongoDB');

    const db = await client.db('myDatabase');
    const user = db.collection('users');
    const data = await user.find({education: {$in : ["BCA", "B.Tech", "MCA"]}}).toArray()
    console.log(data);
    await client.close()