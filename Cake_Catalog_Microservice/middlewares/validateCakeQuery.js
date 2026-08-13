const validateCakeQuery = (req, res, next) => {
    const {
        minPrice,
        maxPrice,
        page,
        limit,
        sortOrder,
        availability
    } = req.query;


    // Validate minPrice
    if (minPrice !== undefined) {
        const value = Number(minPrice);

        if (!Number.isFinite(value)) {
            return res.status(400).json({
                success: false,
                message: "minPrice must be a valid number"
            });
        }

        if (value < 0) {
            return res.status(400).json({
                success: false,
                message: "minPrice cannot be negative"
            });
        }
    }


    // Validate maxPrice
    if (maxPrice !== undefined) {
        const value = Number(maxPrice);

        if (!Number.isFinite(value)) {
            return res.status(400).json({
                success: false,
                message: "maxPrice must be a valid number"
            });
        }

        if (value < 0) {
            return res.status(400).json({
                success: false,
                message: "maxPrice cannot be negative"
            });
        }
    }


    // Validate price range
    if (
        minPrice !== undefined &&
        maxPrice !== undefined &&
        Number(minPrice) > Number(maxPrice)
    ) {
        return res.status(400).json({
            success: false,
            message: "minPrice cannot be greater than maxPrice"
        });
    }


    // Validate page
    if (page !== undefined) {
        const pageNumber = Number(page);

        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            return res.status(400).json({
                success: false,
                message: "page must be a positive integer and greater than 0"
            });
        }
    }


    // Validate limit
    if (limit !== undefined) {
        const limitNumber = Number(limit);

        if (
            !Number.isInteger(limitNumber) ||
            limitNumber < 1 ||
            limitNumber > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "limit must be between 1 and 100"
            });
        }
    }


    // Validate sortOrder
    if (sortOrder !== undefined) {
        if (!["asc", "desc"].includes(sortOrder.toLowerCase())) {
            return res.status(400).json({
                success: false,
                message: "sortOrder must be either asc or desc"
            });
        }
    }


    // Validate availability
    if (availability !== undefined) {
        if (
            availability !== "true" &&
            availability !== "false"
        ) {
            return res.status(400).json({
                success: false,
                message: "availability must be either true or false"
            });
        }
    }


    next();
};

module.exports = validateCakeQuery;