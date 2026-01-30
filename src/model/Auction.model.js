const mongoose = require("mongoose");

const auctionSchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },
    month: {
      type: String, // "2026-03"
      required: true,
    },
    prizedPartyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Party",
      required: true,
    },
    prizeAmount: {
      type: Number,
      required: true,
    },
    conductedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },
  },
  { timestamps: true }
);

// ❗ Only ONE auction per group per month
auctionSchema.index({ groupId: 1, month: 1 }, { unique: true });

module.exports = mongoose.model("Auction", auctionSchema);
