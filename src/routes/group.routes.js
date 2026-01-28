const express = require("express");
const router = express.Router();
const controller = require("../controllers/group.controller");
const { protect } = require("../middlewares/auth.middleware");

router.post("/", protect, controller.createGroup);
router.get("/", protect, controller.getGroups);
router.post(
  "/:groupId/close",
  protect,
  controller.closeGroup
);

module.exports = router;
