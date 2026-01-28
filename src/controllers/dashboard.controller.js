const Group = require("../model/Group.model");
const Party = require("../model/Party.model");
const Payment = require("../model/Payment.model");

exports.getOverviewStats = async (req, res) => {
  const [
    totalGroups,
    totalParties,
    collectedAgg,
    dueAgg,
  ] = await Promise.all([
    Group.countDocuments(),
    Party.countDocuments(),
    Party.aggregate([
      { $group: { _id: null, total: { $sum: "$amountPaid" } } },
    ]),
    Party.aggregate([
      { $group: { _id: null, total: { $sum: "$dueAmount" } } },
    ]),
  ]);

  res.json({
    totalGroups,
    totalParties,
    totalCollected: collectedAgg[0]?.total || 0,
    totalDue: dueAgg[0]?.total || 0,
  });
};


exports.getGroupWiseReport = async (req, res) => {
  const report = await Party.aggregate([
    {
      $group: {
        _id: "$groupId",
        totalCollected: { $sum: "$amountPaid" },
        totalDue: { $sum: "$dueAmount" },
        parties: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: "groups",
        localField: "_id",
        foreignField: "_id",
        as: "group",
      },
    },
    { $unwind: "$group" },
    {
      $project: {
        groupName: "$group.groupName",
        parties: 1,
        totalCollected: 1,
        totalDue: 1,
      },
    },
  ]);

  res.json(report);
};



exports.getMonthlyCollection = async (req, res) => {
  const report = await Payment.aggregate([
    {
      $group: {
        _id: "$paidForMonth", // "2026-01"
        totalCollected: { $sum: "$amount" },
        payments: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.json(report);
};