const adminService = require("../services/admin.service");

exports.registerAdmin = async (req, res) => {
  const admin = await adminService.createAdmin(req.body);
  res.status(201).json({
    message: "Admin created successfully",
    admin,
  });
};

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  console.log(email, password)
  const { token } = await adminService.loginAdmin(email, password);

  res.json({
    message: "Login successful",
    token,
  });
};
