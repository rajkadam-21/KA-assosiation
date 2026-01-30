const express = require("express");
const router = express.Router();

const controller = require("../controllers/payment.controller");
const { protect } = require("../middlewares/auth.middleware");
// ADMIN + COLLECTOR
router.post(
  "/",
  protect,
  controller.makePayment
);

module.exports = router;

