const express = require("express");

const {
    createRating,
    getRatingsByCakeId,
    getAverageRating
} = require("../controllers/rating.controller");

const router = express.Router();


// Submit rating
router.post(
    "/",
    createRating
);


// Get all ratings for a cake
router.get(
    "/cake/:cakeId",
    getRatingsByCakeId
);


// Get average rating for a cake
router.get(
    "/cake/:cakeId/average",
    getAverageRating
);


module.exports = router;