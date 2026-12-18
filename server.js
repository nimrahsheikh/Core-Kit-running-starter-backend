import express from "express"
import mongoose from "mongoose";
import dotenv from "dotenv";
const app = express()
const port = 3000
app.use(express.json())
dotenv.config();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected Successfully"))
.catch((error) => console.log("MongoDB Connection Error:", error));











app.get('/', (req, res) => {
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})