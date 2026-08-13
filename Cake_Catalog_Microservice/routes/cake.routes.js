const express = require('express');
const router = express.Router();
const cakeController = require('../controllers/cake.controller');
const validateCakeQuery = require("../middlewares/validateCakeQuery");

router.post("/", cakeController.addCake);
router.get("/", validateCakeQuery,cakeController.getAllCakes);
router.get("/:id", cakeController.getCakeById);

module.exports = router;