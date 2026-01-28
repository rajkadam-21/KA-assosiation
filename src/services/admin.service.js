const Admin = require("../model/Admin.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.createAdmin = async (data) => {
  const existing = await Admin.findOne({ email: data.email });
  if (existing) throw new Error("Admin already exists");

  const hashedPassword = await bcrypt.hash(data.password, 10);

  return Admin.create({
    ...data,
    password: hashedPassword,
  });
};

exports.loginAdmin = async (email, password) => {

 
  const admin = await Admin.findOne({ email }).select("+password");
  if (!admin) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: admin._id, role: admin.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return { admin, token };
};
