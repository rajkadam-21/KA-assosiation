const partyService = require("../services/party.service");

exports.createParty = async (req, res) => {
  const party = await partyService.createParty(req.body);
  res.status(201).json(party);
};

exports.payAmount = async (req, res) => {
  const { amount } = req.body;
  const party = await partyService.payAmount(req.params.id, amount);
  res.json(party);
};

exports.markPartyAsPrized = async (req, res) => {
  const { prizeMonth } = req.body;

  const party = await partyService.markAsPrized(
    req.params.partyId,
    prizeMonth
  );

  res.json({
    message: "Party marked as PRIZED",
    party,
  });
};

exports.getPartiesByGroup = async (req, res) => {
  const { groupId } = req.params;

  const data = await partyService.getPartiesByGroup(groupId);

  res.json({
    group: {
      id: data.group._id,
      name: data.group.groupName,
      amount: data.group.amount,
      duration: data.group.duration,
      status: data.group.status,
    },
    totalParties: data.parties.length,
    parties: data.parties,
  });
};