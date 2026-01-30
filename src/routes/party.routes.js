const express = require("express");
const router = express.Router();
const controller = require("../controllers/party.controller");
const { protect } = require("../middlewares/auth.middleware");

router.post("/",protect, controller.createParty);
router.post("/:id/pay",protect, controller.payAmount);
router.post(
  "/:partyId/prize",
  protect,
  controller.markPartyAsPrized
);

router.get(
  "/group/:groupId",
  protect,
  controller.getPartiesByGroup
);
module.exports = router;
