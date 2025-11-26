const express = require("express");
const router = express.Router();
const { getMovieDetails } = require("../services/omdbService");

router.get("/", async (req, res) => {
    try {
        const movieId = req.query.id;

        if (!movieId) {
            return res.status(400).json({ error: "Movie ID is required" });
        }

        const movieData = await getMovieDetails(movieId);
        return res.json(movieData);

    } catch (error) {
        return res.status(500).json({
            error: "Internal Server Error",
            details: error.message
        });
    }
});

module.exports = router;
