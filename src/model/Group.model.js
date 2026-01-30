const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema(
  {
    groupHolder: {
      type: String,
      required: true,
      trim: true,
    },
    groupName: {
      type: String,
      required: true,
      unique: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    partiesCount: {
      type: Number,
      default: 0,
    },
    partyLimit: {
      type: Number,
      required: true,
    },
    duration: {
      type: Number, // months
      required: true,
      
    },
    status: {
      type: String,
      enum: ["ACTIVE", "COMPLETED"],
      default: "ACTIVE",
    },
    closedAt: {
      type: Date,
    },

  },
  { timestamps: true }
);

module.exports = mongoose.model("Group", groupSchema);
