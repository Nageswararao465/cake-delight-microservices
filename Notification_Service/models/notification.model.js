const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
    {
        eventId: {
            type: String,
            required: true,
            unique: true
        },

        orderNumber: {
            type: String,
            required: true
        },

        customerId: {
            type: String,
            required: true
        },

        message: {
            type: String,
            required: true
        },

        type: {
            type: String,
            default: "ORDER_CONFIRMATION"
        },

        status: {
            type: String,
            enum: ["PENDING", "SENT", "FAILED"],
            default: "PENDING"
        },

        createdAt: {
            type: Date,
            default: Date.now
        },

        sentAt: {
            type: Date
        }
    }
);

module.exports = mongoose.model(
    "Notification",
    notificationSchema
);