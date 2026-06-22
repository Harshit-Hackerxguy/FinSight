const express = require("express");
const router = express.Router();
const simulatorController = require("../controllers/simulatorController");

router.post("/", simulatorController.simulatePurchase);

module.exports = router;
