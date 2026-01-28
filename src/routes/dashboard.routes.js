
const express = require("express");
const router = express.Router();

const controller = require("../controllers/dashboard.controller");
const { protect } = require("../middlewares/auth.middleware");


// ADMIN only
router.get("/overview", protect, controller.getOverviewStats);
router.get("/group-wise", protect, controller.getGroupWiseReport);
router.get("/monthly", protect, controller.getMonthlyCollection);

module.exports = router;
