const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const port = process.env.PORT || 5002;
require("dotenv").config();

//middleware
app.use(cors());
app.use(express.json());


//database connection
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.7hhptyu.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const jobCollection = client.db("QuickHire").collection("jobs");
    const applicationCollection = client.db("QuickHire").collection("applications");
    //jobs api
    app.get("/jobs", async (req, res) => {
      const cursor = jobCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post("/jobs", async (req, res) => {
      const job = req.body;
      const result = await jobCollection.insertOne(job);
      res.send(result);
    });

    app.get("/jobs/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await jobCollection.findOne(query);
      res.send(result);
    });

    app.delete("/jobs/:id", async (req, res) => {
  try {
    const id     = req.params.id;
    const query  = { _id: new ObjectId(id) };
    const result = await jobCollection.deleteOne(query);

    if (result.deletedCount === 0) {
      return res.status(404).send({ message: "Job not found." });
    }

    res.send({ message: "Job deleted successfully." });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).send({ message: "Internal server error." });
  }
});

    //Application related APIs can be added here
    app.post("/applications", async (req, res) => {
      const application = req.body;
      const result = await applicationCollection.insertOne(application);
      res.send(result);
    });




    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("skillbyte server is running");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        error: "Image size exceeds 5MB limit",
      });
    }
  }

  if (err) {
    return res.status(400).json({ error: err.message });
  }

  next();
});