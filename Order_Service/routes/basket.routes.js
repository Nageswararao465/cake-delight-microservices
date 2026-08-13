const express = require("express");

const router = express.Router();

const basketController = require("../controllers/basket.controller");


router.post(
    "/items",
    basketController.addToBasket
);

router.get(
    "/",
    basketController.getBasket
);


router.put(
    "/items/:cakeId",
    basketController.updateBasketItem
);

router.delete(
    "/items/:cakeId",
    basketController.removeFromBasket
);


module.exports = router;