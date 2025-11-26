const axios = require("axios");
const cache = require("../utils/cache");
require("dotenv").config();

const OMDB_BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.OMDB_API_KEY;

async function searchMovies(title) {
    const cacheKey = `search_${title}`;
    const cachedData = cache.get(cacheKey);
    
    if (cachedData) {
        return cachedData;
    }

    const response = await axios.get(OMDB_BASE_URL, {
        params: {
            s: title,
            apikey: API_KEY
        },
    });

    cache.set(cacheKey, response.data);
    return response.data;
}

async function getMovieDetails(movieId) {
    const cacheKey = `movie_${movieId}`;
    const cachedData = cache.get(cacheKey);
    
    if (cachedData) {
        return cachedData;
    }

    const response = await axios.get(OMDB_BASE_URL, {
        params: {
            i: movieId,
            plot: "full",
            apikey: API_KEY,
        },
    });

    cache.set(cacheKey, response.data);
    return response.data;
}

module.exports = {
    searchMovies,
    getMovieDetails
};
