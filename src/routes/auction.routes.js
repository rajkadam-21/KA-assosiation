const express = require("express");
const router = express.Router();

const controller = require("../controllers/auction.controller");
const { protect } = require("../middlewares/auth.middleware");

router.post(
  "/conduct",
  protect,
  controller.conductAuction
);

module.exports = router;
