const Notification = require("../models/notification.model");

const processOrderCompleted = async (event) => {
    const { eventId, data } = event;

    // Prevent duplicate notification
    const existingNotification = await Notification.findOne({
        eventId
    });

    if (existingNotification) {
        console.log(
            `Notification already exists for event ${eventId}`
        );

        return existingNotification;
    }

    const message =
        `Your order ${data.orderNumber} has been confirmed successfully. ` +
        `Total amount: ₹${data.totalAmount}.`;

    const notification = await Notification.create({
        eventId,
        orderNumber: data.orderNumber,
        customerId: data.customerId,
        message,
        type: "ORDER_CONFIRMATION",
        status: "SENT",
        sentAt: new Date()
    });

    console.log(
        `Notification created for ${data.orderNumber}`
    );

    return notification;
};

module.exports = {
    processOrderCompleted
};