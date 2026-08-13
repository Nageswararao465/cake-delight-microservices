const express = require("express");

const router = express.Router();

const orderController = require("../controllers/order.controller");


router.post(
    "/checkout",
    orderController.checkout
);

router.get(
    "/:orderNumber",
    orderController.getOrderByNumber
);

router.get(
    "/",
    orderController.getCustomerOrders
);


module.exports = router;