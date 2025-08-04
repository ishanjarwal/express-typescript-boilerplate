import express from "express";
import dotenv from "dotenv";

// Config ENV
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(express.json()); // to read the request body

// Routes
app.get("/", (req, res) => {
  res.send("Simple Express server with TS");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
