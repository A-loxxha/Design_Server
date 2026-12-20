import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

const app = express();

app.use(
  cors({
    origin: [
      "https://best-design-vfx3.netlify.app",
      "https://best-design-eve.netlify.app",
      "http://localhost:5173",
    ],
  })
);
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("MongoDB connection error:", err));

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

app.get("/", (req, res) => {
  res.send("Design server is running");
});

app.get("/measurements", async (req, res) => {
  try {
    const all = await Measurement.find();
    res.json(all);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch measurements" });
  }
});

app.post("/measurements", async (req, res) => {
  try {
    const created = await Measurement.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Failed to create measurement" });
  }
});

app.patch("/measurements/:id", async (req, res) => {
  try {
    const updated = await Measurement.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Failed to update measurement" });
  }
});

app.delete("/measurements/:id", async (req, res) => {
  try {
    const deleted = await Measurement.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete measurement" });
  }
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});