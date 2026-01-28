const mongoose = require("mongoose");

const groupSnapshotSchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },
    summary: {
      totalCollected: Number,
      totalDue: Number,
      totalPenalty: Number,
      parties: Number,
    },
    parties: [
      {
        partyId: mongoose.Schema.Types.ObjectId,
        name: String,
        amountPaid: Number,
        dueAmount: Number,
        penaltyAmount: Number,
      },
    ],
    closedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("GroupSnapshot", groupSnapshotSchema);
