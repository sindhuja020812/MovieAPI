const express = require("express");

const cors = require("cors");

const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("🌿 GhibliVerse Backend Running");
});

const PORT = process.env.PORT || 5000;
const authRoutes=require("./routes/authRoutes");

const movieRoutes=require("./routes/movieRoutes");


app.use("/api/auth",authRoutes);

app.use("/api/movies",movieRoutes);
app.get("/", (req, res) => {
  res.send("🌿 GhibliVerse Backend Running");
});
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});