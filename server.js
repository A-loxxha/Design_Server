import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

const Measurement = mongoose.model(
  "Measurement",
  new mongoose.Schema({
    name: String,
    design: String,
    head: String,
    torso: String,
    vertical: String,
    arms: String,
    legs: String,
  })
);

app.get("/measurements", async (req, res) => {
  const all = await Measurement.find();
  res.json(all);
});

app.post("/measurements", async (req, res) => {
  const created = await Measurement.create(req.body);
  res.json(created);
});

app.patch("/measurements/:id", async (req, res) => {
  const updated = await Measurement.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete("/measurements/:id", async (req, res) => {
  await Measurement.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.use(cors({ origin: ["https://YOUR-USERNAME.github.io", "http://localhost:5173"] }));