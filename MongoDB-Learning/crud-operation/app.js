import { MongoClient, ObjectId } from "mongodb";
const client = new MongoClient('mongodb://127.0.0.1:27017');

    await client.connect();
    console.log('Connected to MongoDB');

    const db = await client.db('myDatabase');

    //fetch data
    const users = await db.collection('users').find().toArray()
    
    // create data
    const collections = await db.collection('users');
    const createData = await collections.insertOne({name:"Sanaya Verma", age:35, education:"MBA Graduatae", CGPA:99.99});
    console.log(createData)

    // delete data
    const collections = await db.collection('users');
    const deletedData = await collections.deleteOne({_id: new ObjectId("6b2e3711ac1cdc49a4c58b02")})
    console.log(deletedData);

    // find using id
    const collections = await db.collection('users');
    const findObj = await collections.findOne({_id: new ObjectId("6b2e3defc3d4d7d23d30b73e")});
    // const findObj = await collections.findOne({name : "Sanaya Verma"}) // It's working perfectly
    console.log(findObj);
    await client.close();
  