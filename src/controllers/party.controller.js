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
