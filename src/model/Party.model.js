const mongoose = require("mongoose");

const partySchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },

    // 🔹 PARTY TYPE
    partyType: {
      type: String,
      enum: ["SINGLE", "GROUP"],
      default: "SINGLE",
    },

    // 🔹 SINGLE PERSON
    name: {
      type: String,
      required: function () {
        return this.partyType === "SINGLE";
      },
    },

    // 🔹 GROUP PARTY
    members: [
      {
        name: String,
        mobileNo: Number,
      },
    ],

    mobileNo: Number,
    email: String,
    address: String,

    // 🔹 PRIZE STATUS
    prizeStatus: {
      type: String,
      enum: ["PRIZED", "UNPRIZED"],
      default: "UNPRIZED",
    },

    prizeMonth: {
      type: String, // "2026-03"
    },

    prizeAmount: {
      type: Number,
    },

    amountPaid: {
      type: Number,
      default: 0,
    },

    dueAmount: {
      type: Number,
      default: 0,
    },

    penaltyAmount: {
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
  },
  { timestamps: true }
);

module.exports = mongoose.model("Party", partySchema);
