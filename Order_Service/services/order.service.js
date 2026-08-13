const Basket = require("../models/basket.model");
const Order = require("../models/order.model");

const generateOrderNumber = require("../utils/orderNumber");

const basketService = require("./basket.service");


const {
    publishOrderCompleted
} = require("../config/rabbitmq");


// Checkout
const checkout = async (customerId) => {

    // Get customer's basket with latest catalog information
    const basket = await basketService.getBasket(customerId);


    // Check if basket is empty
    if (!basket.items || basket.items.length === 0) {
        throw new Error("Basket is empty");
    }


    // Check availability of every cake
    const unavailableItems = basket.items.filter(
        item => item.availability === false
    );


    if (unavailableItems.length > 0) {

        throw new Error(
            `The following cake is currently unavailable: ${unavailableItems[0].name}`
        );
    }


    // Create order items
    const orderItems = basket.items.map(item => {

        return {
            cakeId: item.cakeId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            subtotal: item.subtotal
        };

    });


    // Calculate total
    const totalAmount = orderItems.reduce(
        (total, item) => total + item.subtotal,
        0
    );


    // Generate order number
    const orderNumber = generateOrderNumber();


    // Create order
    const order = new Order({

        orderNumber,

        customerId,

        items: orderItems,

        totalAmount,

        status: "CONFIRMED"

    });


    // Save order
   const savedOrder = await order.save();


// Clear customer's basket
await Basket.findOneAndUpdate(
    { customerId },
    { $set: { items: [] } }
);


// Create ORDER_COMPLETED event
const event = {

    eventType: "ORDER_COMPLETED",

    eventId: savedOrder._id.toString(),

    occurredAt: new Date().toISOString(),

    data: {
        orderNumber: savedOrder.orderNumber,
        customerId: savedOrder.customerId,
        totalAmount: savedOrder.totalAmount,
        status: savedOrder.status
    }
};


// Publish event
await publishOrderCompleted(event);


return savedOrder;

}


// Get Order By Order Number
const getOrderByNumber = async (orderNumber) => {

    const order = await Order.findOne({
        orderNumber
    });

    if (!order) {
        throw new Error("Order not found");
    }

    return order;
};


// Get All Orders For Customer
const getCustomerOrders = async (customerId) => {

    const orders = await Order.find({
        customerId
    }).sort({
        createdAt: -1
    });

    return orders;
};


module.exports = {
    checkout,
    getOrderByNumber,
    getCustomerOrders
};