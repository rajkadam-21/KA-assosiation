const Auction = require("../model/Auction.model");
const Party = require("../model/Party.model");
const Group = require("../model/Group.model");

exports.conductAuction = async ({ groupId, partyId, month, adminId }) => {
  const group = await Group.findById(groupId);
  if (!group) throw new Error("Group not found");

  // ❗ Check if auction already done
  const existing = await Auction.findOne({ groupId, month });
  if (existing) throw new Error("Auction already conducted for this month");

  const party = await Party.findById(partyId);
  if (!party) throw new Error("Party not found");

  if (party.prizeStatus === "PRIZED") {
    throw new Error("Party already prized");
  }

  // 1️⃣ Create auction record
  await Auction.create({
    groupId,
    month,
    prizedPartyId: partyId,
    prizeAmount: group.amount,
    conductedBy: adminId,
  });

  // 2️⃣ Mark party as PRIZED
  party.prizeStatus = "PRIZED";
  party.prizeMonth = month;
  party.prizeAmount = group.amount;
  await party.save();

  return party;
};
