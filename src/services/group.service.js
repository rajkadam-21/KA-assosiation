const Group = require("../model/Group.model");
const Party = require("../model/Party.model");
const GroupSnapshot = require("../model/GroupSnapshot.model");

exports.createGroup = async (data) => {
  return Group.create(data);
};

exports.getAllGroups = async () => {
  return Group.find();
};

exports.closeGroup = async (groupId, adminId) => {
  const group = await Group.findById(groupId);
  if (!group) throw new Error("Group not found");

  if (group.status === "COMPLETED") {
    throw new Error("Group already closed");
  }

  const parties = await Party.find({ groupId });

  const snapshot = {
    groupId,
    summary: {
      totalCollected: parties.reduce((s, p) => s + p.amountPaid, 0),
      totalDue: parties.reduce((s, p) => s + p.dueAmount, 0),
      totalPenalty: parties.reduce((s, p) => s + p.penaltyAmount, 0),
      parties: parties.length,
    },
    parties: parties.map((p) => ({
      partyId: p._id,
      name: p.name,
      amountPaid: p.amountPaid,
      dueAmount: p.dueAmount,
      penaltyAmount: p.penaltyAmount,
    })),
    closedBy: adminId,
  };

  await GroupSnapshot.create(snapshot);

  group.status = "COMPLETED";
  group.closedAt = new Date();
  await group.save();

  return group;
};

exports.getGroupMonthlyStatus = async (groupId) => {
  const parties = await Party.find({ groupId });

  const auctions = await Auction.find({ groupId })
    .populate("prizedPartyId", "name");

  return {
    parties,
    auctions,
  };
};