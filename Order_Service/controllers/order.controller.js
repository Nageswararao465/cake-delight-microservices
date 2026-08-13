const orderService = require("../services/order.service");


// Checkout
const checkout = async (req, res, next) => {

    try {

        const customerId = req.headers["x-customer-id"];


        // Validate customer
        if (!customerId) {
            return res.status(400).json({
                success: false,
                message: "x-customer-id header is required"
            });
        }


        const order = await orderService.checkout(
            customerId
        );


        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            data: order
        });

    } catch (error) {

        next(error);

    }
};


// Get Order By Order Number
const getOrderByNumber = async (req, res, next) => {

    try {

        const orderNumber = req.params.orderNumber;

        if (!orderNumber) {
            return res.status(400).json({
                success: false,
                message: "Order number is required"
            });
        }


        const order = await orderService.getOrderByNumber(
            orderNumber
        );


        res.status(200).json({
            success: true,
            data: order
        });

    } catch (error) {

        if (error.message === "Order not found") {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
};


const getCustomerOrders = async (req, res, next) => {

    try {

        const customerId = req.headers["x-customer-id"];

        if (!customerId) {
            return res.status(400).json({
                success: false,
                message: "x-customer-id header is required"
            });
        }

        const orders = await orderService.getCustomerOrders(
            customerId
        );

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (error) {

        next(error);

    }
};


module.exports = {
    checkout,
    getOrderByNumber,
    getCustomerOrders
};