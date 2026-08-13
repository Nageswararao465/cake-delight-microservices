const axios = require("axios");
const mongoose = require("mongoose");

const Basket = require("../models/basket.model");

const CATALOG_SERVICE_URL = process.env.CATALOG_SERVICE_URL;


// Add Cake To Basket
const addToBasket = async (customerId, cakeId, quantity) => {

    // Validate cake ID format
    if (!mongoose.Types.ObjectId.isValid(cakeId)) {
        throw new Error("Invalid cake ID");
    }

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Quantity must be a positive integer");
    }


    // Get cake from Catalog Service
    let cake;

    try {

        const response = await axios.get(
            `${CATALOG_SERVICE_URL}/api/cakes/${cakeId}`
        );

        cake = response.data.data;

    } catch (error) {

        if (error.response && error.response.status === 404) {
            throw new Error("Cake not found");
        }

        if (error.response && error.response.status === 400) {
            throw new Error("Invalid cake ID");
        }

        throw new Error("Unable to communicate with Cake Catalog Service");
    }


    // Check availability
    if (!cake.availability) {
        throw new Error("Cake is currently unavailable");
    }


    // Find customer's basket
    let basket = await Basket.findOne({
        customerId
    });


    // Create basket if it doesn't exist
    if (!basket) {

        basket = new Basket({
            customerId,
            items: [
                {
                    cakeId,
                    quantity
                }
            ]
        });

    } else {

        // Check whether cake already exists
        const existingItem = basket.items.find(
            item => item.cakeId.toString() === cakeId
        );


        if (existingItem) {

            existingItem.quantity += quantity;

        } else {

            basket.items.push({
                cakeId,
                quantity
            });

        }
    }


    await basket.save();

    return basket;
};



// Get Customer Basket
const getBasket = async (customerId) => {

    // Find customer's basket
    const basket = await Basket.findOne({
        customerId
    });

    // Basket does not exist
    if (!basket) {
        return {
            customerId,
            items: [],
            totalItems: 0,
            totalAmount: 0
        };
    }


    // Get cake details for every basket item
    const items = await Promise.all(

        basket.items.map(async (item) => {

            try {

                const response = await axios.get(
                    `${CATALOG_SERVICE_URL}/api/cakes/${item.cakeId}`
                );

                const cake = response.data.data;

                const subtotal = cake.price * item.quantity;

                return {
                    cakeId: item.cakeId,
                    name: cake.name,
                    description: cake.description,
                    category: cake.category,
                    price: cake.price,
                    availability: cake.availability,
                    imageReference: cake.imageReference,
                    quantity: item.quantity,
                    subtotal
                };

            } catch (error) {

                throw new Error(
                    `Unable to retrieve cake details for ${item.cakeId}`
                );
            }
        })
    );


    // Calculate total number of items
    const totalItems = items.reduce(
        (total, item) => total + item.quantity,
        0
    );


    // Calculate total amount
    const totalAmount = items.reduce(
        (total, item) => total + item.subtotal,
        0
    );


    return {
        customerId: basket.customerId,
        items,
        totalItems,
        totalAmount
    };
};



// Update Basket Item Quantity
const updateBasketItem = async (customerId, cakeId, quantity) => {

    // Validate cake ID
    if (!mongoose.Types.ObjectId.isValid(cakeId)) {
        throw new Error("Invalid cake ID");
    }

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Quantity must be a positive integer");
    }


    // Find customer's basket
    const basket = await Basket.findOne({
        customerId
    });

    if (!basket) {
        throw new Error("Basket not found");
    }


    // Find cake in basket
    const basketItem = basket.items.find(
        item => item.cakeId.toString() === cakeId
    );

    if (!basketItem) {
        throw new Error("Cake is not present in the basket");
    }


    // Check cake availability from Catalog Service
    try {

        const response = await axios.get(
            `${CATALOG_SERVICE_URL}/api/cakes/${cakeId}`
        );

        const cake = response.data.data;

        if (!cake.availability) {
            throw new Error("Cake is currently unavailable");
        }

    } catch (error) {

        if (error.message === "Cake is currently unavailable") {
            throw error;
        }

        if (error.response && error.response.status === 404) {
            throw new Error("Cake not found");
        }

        throw new Error(
            "Unable to communicate with Cake Catalog Service"
        );
    }


    // Update quantity
    basketItem.quantity = quantity;

    await basket.save();

    return basket;
};


// Remove Cake From Basket
const removeFromBasket = async (customerId, cakeId) => {

    // Validate cake ID
    if (!mongoose.Types.ObjectId.isValid(cakeId)) {
        throw new Error("Invalid cake ID");
    }


    // Find customer's basket
    const basket = await Basket.findOne({
        customerId
    });

    if (!basket) {
        throw new Error("Basket not found");
    }


    // Check whether cake exists in basket
    const itemExists = basket.items.some(
        item => item.cakeId.toString() === cakeId
    );

    if (!itemExists) {
        throw new Error("Cake is not present in the basket");
    }


    // Remove the cake
    basket.items = basket.items.filter(
        item => item.cakeId.toString() !== cakeId
    );


    await basket.save();

    return basket;
};


module.exports = {
    addToBasket,
    getBasket,
    updateBasketItem,
    removeFromBasket
};