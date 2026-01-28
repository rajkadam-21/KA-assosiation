const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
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
    paymentMode: {
      type: String,
      enum: ["CASH", "UPI", "BANK"],
      default: "CASH",
    },
    paidForMonth: {
      type: String, // "2026-01"
      required: true,
    },
    collectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin", // ADMIN or COLLECTOR
      required: true,
    },
    remarks: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
