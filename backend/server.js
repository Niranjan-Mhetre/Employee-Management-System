import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // to parse JSON body

// Mount routes
app.use("/api/employees", employeeRoutes);

mongoose.connect("mongodb://localhost:27017/employees", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));
