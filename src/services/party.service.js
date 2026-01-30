const Party = require("../model/Party.model");
const Group = require("../model/Group.model");

exports.createParty = async (data) => {
  const group = await Group.findById(data.groupId);

  if (group.status === "COMPLETED") {
  throw new Error("Group is closed. Cannot add party.");
}

  if (!group) throw new Error("Group not found");

  if (group.partiesCount >= group.partyLimit) {
    throw new Error("Party limit exceeded");
  }

  const party = await Party.create(data);

  group.partiesCount += 1;
  await group.save();

  return party;
};

exports.payAmount = async (partyId, amount) => {
  const party = await Party.findById(partyId);

  party.amountPaid += amount;
  party.dueAmount = Math.max(0, party.dueAmount - amount);
  party.due = party.dueAmount > 0;

  return party.save();
};

exports.markAsPrized = async (partyId, prizeMonth) => {
  const party = await Party.findById(partyId);
  if (!party) throw new Error("Party not found");

  if (party.prizeStatus === "PRIZED") {
    throw new Error("Party already prized");
  }

  const group = await Group.findById(party.groupId);

  party.prizeStatus = "PRIZED";
  party.prizeMonth = prizeMonth;
  party.prizeAmount = group.amount;

  await party.save();

  return party;
};


exports.getPartiesByGroup = async (groupId) => {
  const group = await Group.findById(groupId);
  if (!group) {
    throw new Error("Group not found");
  }

  const parties = await Party.find({ groupId })
    .sort({ createdAt: 1 });

  return {
    group,
    parties,
  };
};