const { MongoClient, ObjectId } = require("mongodb");

const url = process.env.DB_URL || "mongodb://localhost:27017/mydb";
const client = new MongoClient(url);

let collection;

async function init() {
  await client.connect();
  const db = client.db();
  collection = db.collection("items");
  console.log("Connected to MongoDB");
}

async function insertItem(item) {
  return collection.insertOne(item);
}

async function getItems() {
  return collection.find({}).toArray();
}

async function updateQuantity(id, quantity) {
  return collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: { quantity } }
  );
}

module.exports = {
  init,
  insertItem,
  getItems,
  updateQuantity
};

