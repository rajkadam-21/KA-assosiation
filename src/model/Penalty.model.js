const mongoose = require("mongoose");

const penaltySchema = new mongoose.Schema(
  {
    partyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Party",
      required: true,
    },
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    month: {
      type: String, // "2026-02"
      required: true,
    },
    reason: {
      type: String,
      default: "Late payment penalty",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Penalty", penaltySchema);
