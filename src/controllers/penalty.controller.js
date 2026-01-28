const Penalty = require("../model/Penalty.model");

exports.getPenaltiesByParty = async (req, res) => {
  const penalties = await Penalty.find({
    partyId: req.params.partyId,
  });
  res.json(penalties);
};
