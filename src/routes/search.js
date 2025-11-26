import express from "express";
import { searchMovies } from "../services/omdbService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { title } = req.query;
  if (!title) return res.status(400).json({ error: "Title is required" });

  try {
    const movies = await searchMovies(title);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
