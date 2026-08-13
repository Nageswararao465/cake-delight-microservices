const Cake = require("../models/cake.model");

// Create Cake
const addCake = async (cakeData) => {
    const cake = await Cake.create(cakeData);

    return cake;
};


// Get All Cakes with Dynamic Filters
const getAllCakes = async (filters) => {

    const {
        name,
        category,
        minPrice,
        maxPrice,
        availability,
        page = 1,
        limit = 10,
        sortBy = "createdAt",
        sortOrder = "desc"
    } = filters;


    // MongoDB filter object
    const query = {};


    // Filter by name
    if (name) {
        query.name = {
            $regex: name,
            $options: "i"
        };
    }


    // Filter by category
    if (category) {
        query.category = {
            $regex: `^${category}$`,
            $options: "i"
        };
    }


   // Filter by price range
if (minPrice !== undefined || maxPrice !== undefined) {

    query.price = {};

    if (minPrice !== undefined) {
        query.price.$gte = Number(minPrice);
    }

    if (maxPrice !== undefined) {
        query.price.$lte = Number(maxPrice);
    }
}


    // Filter by availability
    if (availability !== undefined) {
        query.availability = availability === "true";
    }


    // Pagination
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const skip = (pageNumber - 1) * limitNumber;


    // Sorting
    const sort = {};

    sort[sortBy] = sortOrder === "asc" ? 1 : -1;


    // Fetch cakes
    const cakes = await Cake.find(query)
        .sort(sort)
        .skip(skip)
        .limit(limitNumber);


    // Total matching cakes
    const total = await Cake.countDocuments(query);


    return {
        cakes,
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber)
    };
};


// Get Cake By ID
const getCakeById = async (cakeId) => {

    const cake = await Cake.findById(cakeId);

    return cake;
};


module.exports = {
    addCake,
    getAllCakes,
    getCakeById
};