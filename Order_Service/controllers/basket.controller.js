const basketService = require("../services/basket.service");


const addToBasket = async (req, res, next) => {

    try {

        const customerId = req.headers["x-customer-id"];

        const { cakeId, quantity } = req.body;


        // Validate customer
        if (!customerId) {
            return res.status(400).json({
                success: false,
                message: "x-customer-id header is required"
            });
        }


        // Validate cakeId
        if (!cakeId) {
            return res.status(400).json({
                success: false,
                message: "cakeId is required"
            });
        }


        // Validate quantity
        if (quantity === undefined) {
            return res.status(400).json({
                success: false,
                message: "quantity is required"
            });
        }


        const basket = await basketService.addToBasket(
            customerId,
            cakeId,
            quantity
        );


        res.status(201).json({
            success: true,
            message: "Cake added to basket successfully",
            data: basket
        });

    } catch (error) {

        next(error);

    }
};


const getBasket = async (req, res, next) => {

    try {

        const customerId = req.headers["x-customer-id"];


        // Validate customer
        if (!customerId) {
            return res.status(400).json({
                success: false,
                message: "x-customer-id header is required"
            });
        }


        const basket = await basketService.getBasket(
            customerId
        );


        res.status(200).json({
            success: true,
            data: basket
        });

    } catch (error) {

        next(error);

    }
};


const updateBasketItem = async (req, res, next) => {

    try {

        const customerId = req.headers["x-customer-id"];

        const cakeId = req.params.cakeId;

        const { quantity } = req.body;


        // Validate customer
        if (!customerId) {
            return res.status(400).json({
                success: false,
                message: "x-customer-id header is required"
            });
        }


        // Validate quantity
        if (quantity === undefined) {
            return res.status(400).json({
                success: false,
                message: "quantity is required"
            });
        }


        const basket = await basketService.updateBasketItem(
            customerId,
            cakeId,
            quantity
        );


        res.status(200).json({
            success: true,
            message: "Basket item updated successfully",
            data: basket
        });

    } catch (error) {

        next(error);

    }
};



const removeFromBasket = async (req, res, next) => {

    try {

        const customerId = req.headers["x-customer-id"];

        const cakeId = req.params.cakeId;


        // Validate customer
        if (!customerId) {
            return res.status(400).json({
                success: false,
                message: "x-customer-id header is required"
            });
        }


        const basket = await basketService.removeFromBasket(
            customerId,
            cakeId
        );


        res.status(200).json({
            success: true,
            message: "Cake removed from basket successfully",
            data: basket
        });

    } catch (error) {

        next(error);

    }
};


module.exports = {
    addToBasket,
    getBasket,
    updateBasketItem,
    removeFromBasket
};
   