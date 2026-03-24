const express = require("express");
const dotenv = require("dotenv");
const cors = require('cors')
const { MongoClient } = require("mongodb");


dotenv.config();

const app = express();
const port = process.env.PORT || 3001 ;


app.use(cors({
  origin: "*"
}))

app.use(express.json())

const client = new MongoClient(process.env.MONGO_URI);

const dbName = "vaulty";


async function startServer() {
  try {
    await client.connect()

    //GET all the password
app.get("/", async (req, res) => {
    const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});

// SAVE a password
app.post("/", async (req, res) => {
    const password = req.body
    const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.insertOne(password);
res.send({success: true, result: findResult});
});

//DELETE a password by id
app.delete("/", async (req, res) => {
    const password = req.body
    const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.deleteOne(password);
res.send({success: true, result: findResult});
});

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`);
});

  } catch (error) {
    console.error("MongoDB connection error:", err)
  }
}

startServer()







