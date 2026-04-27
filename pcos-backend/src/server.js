import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import symptomRoutes from "./routes/symptomRoutes.js";
import cycleRoutes from "./routes/cycleRoutes.js";
import exerciseRoutes from "./routes/exerciseRoutes.js";
import cors from "cors";

dotenv.config();
// console.log("Checking Env:", process.env.PORT, process.env.MONGODB_URI ? "URI Found" : "URI Missing");

const app = express();
app.use(cors());

app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("PCOS Tracker API Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use('/api/cycle', cycleRoutes);
app.use("/api/exercise", exerciseRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});