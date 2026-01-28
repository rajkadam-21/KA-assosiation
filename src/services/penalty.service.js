const Party = require("../models/Party.model");
const Penalty = require("../models/Penalty.model");

exports.applyPenalty = async (party, amount, month) => {
  // prevent duplicate penalty
  const exists = await Penalty.findOne({
    partyId: party._id,
    month,
  });

  if (exists) return;

  await Penalty.create({
    partyId: party._id,
    groupId: party.groupId,
    amount,
    month,
  });

  party.dueAmount += amount;
  party.due = true;

  await party.save();
};
