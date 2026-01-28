const express = require("express");
const router = express.Router();
const controller = require("../controllers/penalty.controller");

router.get("/:id", controller.getPenaltiesByParty)
