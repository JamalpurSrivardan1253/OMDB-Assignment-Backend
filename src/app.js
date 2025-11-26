import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import searchRoutes from "./routes/search.js";
import movieRoutes from "./routes/movie.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.use("/api/search", searchRoutes);
app.use("/api/movie", movieRoutes);

app.get("/", (req, res) => {
  res.send("OMDB Movie Explorer API is running...");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
