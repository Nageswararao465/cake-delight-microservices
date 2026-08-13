const Notification = require("../models/notification.model");


// Get notifications for a customer
const getCustomerNotifications = async (req, res, next) => {
    try {
        const { customerId } = req.params;

        const notifications = await Notification
            .find({ customerId })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });

    } catch (error) {
        next(error);
    }
};


// Get notification by ID
const getNotificationById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const notification = await Notification.findById(id);

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            data: notification
        });

    } catch (error) {
        next(error);
    }
};


const updateNotificationStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Validate status
        const allowedStatuses = [
            "PENDING",
            "SENT",
            "FAILED"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid notification status",
                allowedStatuses
            });
        }

        const notification =
            await Notification.findById(id);

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        notification.status = status;

        // Set sentAt only when notification is marked SENT
        if (status === "SENT") {
            notification.sentAt = new Date();
        }

        await notification.save();

        res.status(200).json({
            success: true,
            message: "Notification status updated successfully",
            data: notification
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    getCustomerNotifications,
    getNotificationById,
    updateNotificationStatus
};