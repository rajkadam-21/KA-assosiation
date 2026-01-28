const Payment = require("../model/Payment.model");
const Party = require("../model/Party.model");

exports.makePayment = async ({
  partyId,
  groupId,
  amount,
  paidForMonth,
  paymentMode,
  remarks,
  collectedBy,
}) => {
  const party = await Party.findById(partyId);
  if (!party) throw new Error("Party not found");

  const group = await Group.findById(groupId);

if (group.status === "COMPLETED") {
  throw new Error("Group is closed. Payments not allowed.");
}

  // 1️⃣ create immutable payment record
  const payment = await Payment.create({
    partyId,
    groupId,
    amount,
    paidForMonth,
    paymentMode,
    remarks,
    collectedBy,
  });

  // 2️⃣ update party summary

let remaining = amount;

// clear penalty first
if (party.penaltyAmount > 0) {
  const penaltyPaid = Math.min(remaining, party.penaltyAmount);
  party.penaltyAmount -= penaltyPaid;
  remaining -= penaltyPaid;
}

// then clear principal due
if (remaining > 0) {
  party.dueAmount = Math.max(0, party.dueAmount - remaining);
}

party.amountPaid += amount;
party.due = party.dueAmount > 0 || party.penaltyAmount > 0;

await party.save();


  return payment;
};
