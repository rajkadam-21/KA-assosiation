const mongoose = require("mongoose");

const partySchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    mobileNo: {
      type: Number,
      required: true,
    },
    email: {
      type: String,
    },
    address: {
      type: String,
    },
    amountPaid: {
      type: Number,
      default: 0,
    },
    dueAmount: {
      type: Number,
      default: 0,
    },
    due: {
      type: Boolean,
      default: false,
    },
    joinDate: {
      type: Date,
      default: Date.now,
    },
    penaltyAmount: {
  type: Number,
  default: 0,
},
lastDueAppliedMonth: {
  type: String, // "2026-02"
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Party", partySchema);
