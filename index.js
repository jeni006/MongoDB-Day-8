const { MongoClient } = require("mongodb");

// Connection URL
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

// Database Name
const dbName = "fullstackDB";

async function main() {
  await client.connect();
  console.log("✅ Connected successfully to MongoDB");

  const db = client.db(dbName);
  const collection = db.collection("users");

  // Insert a document
  const insertResult = await collection.insertOne({
    name: "Arun",
    email: "arun@gmail.com",
    role: "student"
  });
  console.log("Inserted document =>", insertResult);

  // Find the documents
  const findResult = await collection.find({}).toArray();
  console.log("Found documents =>", findResult);

  await client.close();
}

main().catch(console.error);
