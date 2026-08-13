const express = require("express");


const {
    getCustomerNotifications,
    getNotificationById,
    updateNotificationStatus
} = require("../controllers/notification.controller");

const router = express.Router();


// Get all notifications for a customer
router.get(
    "/customer/:customerId",
    getCustomerNotifications
);


// Get notification by ID
router.get(
    "/:id",
    getNotificationById
);

router.patch(
    "/:id/status",
    updateNotificationStatus
);


module.exports = router;