const paymentService = require("../services/payment.service");

exports.makePayment = async (req, res) => {
    
  const payment = await paymentService.makePayment({
    ...req.body,
    collectedBy: req.admin.id, // from JWT
  });

  res.status(201).json({
    message: "Payment recorded successfully",
    payment,
  });
};
