const auctionService = require("../services/auction.service");

exports.conductAuction = async (req, res) => {
  const { groupId, partyId, month } = req.body;

  const party = await auctionService.conductAuction({
    groupId,
    partyId,
    month,
    adminId: req.admin.id,
  });

  res.json({
    message: "Auction completed, party marked as PRIZED",
    party,
  });
};
