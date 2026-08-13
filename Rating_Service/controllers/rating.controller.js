const ratingService = require("../services/rating.service");


// Create a rating
const createRating = async (req, res, next) => {
    try {
        const {
            cakeId,
            customerId,
            rating,
            review
        } = req.body;

        if (!cakeId || !customerId || rating === undefined) {
            return res.status(400).json({
                success: false,
                message: "cakeId, customerId and rating are required"
            });
        }

        if (
            typeof rating !== "number" ||
            rating < 1 ||
            rating > 5
        ) {
            return res.status(400).json({
                success: false,
                message: "Rating must be a number between 1 and 5"
            });
        }

        const newRating =
            await ratingService.createRating({
                cakeId,
                customerId,
                rating,
                review
            });

        res.status(201).json({
            success: true,
            message: "Rating submitted successfully",
            data: newRating
        });

    } catch (error) {
        next(error);
    }
};


// Get ratings for a cake
const getRatingsByCakeId = async (req, res, next) => {
    try {
        const { cakeId } = req.params;

        const ratings =
            await ratingService.getRatingsByCakeId(cakeId);

        res.status(200).json({
            success: true,
            count: ratings.length,
            data: ratings
        });

    } catch (error) {
        next(error);
    }
};


// Get average rating
const getAverageRating = async (req, res, next) => {
    try {
        const { cakeId } = req.params;

        const result =
            await ratingService.getAverageRating(cakeId);

        res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createRating,
    getRatingsByCakeId,
    getAverageRating
};