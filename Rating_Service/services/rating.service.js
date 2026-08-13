const Rating = require("../models/rating.model");


// Create a rating
const createRating = async (ratingData) => {
    const rating = new Rating(ratingData);

    return await rating.save();
};


// Get all ratings for a cake
const getRatingsByCakeId = async (cakeId) => {
    return await Rating
        .find({ cakeId })
        .sort({ createdAt: -1 });
};


// Calculate average rating for a cake
const getAverageRating = async (cakeId) => {

    const result = await Rating.aggregate([
        {
            $match: {
                cakeId: cakeId
            }
        },
        {
            $group: {
                _id: "$cakeId",
                averageRating: {
                    $avg: "$rating"
                },
                totalRatings: {
                    $sum: 1
                }
            }
        }
    ]);

    if (result.length === 0) {
        return {
            cakeId,
            averageRating: 0,
            totalRatings: 0
        };
    }

    return {
        cakeId,
        averageRating:
            Number(result[0].averageRating.toFixed(2)),
        totalRatings:
            result[0].totalRatings
    };
};


module.exports = {
    createRating,
    getRatingsByCakeId,
    getAverageRating
};