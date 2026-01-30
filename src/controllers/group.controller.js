const groupService = require("../services/group.service");

exports.createGroup = async (req, res) => {
  const group = await groupService.createGroup(req.body);
  res.status(201).json(group);
};

exports.getGroups = async (req, res) => {
  const groups = await groupService.getAllGroups();
  res.json(groups);
};

exports.closeGroup = async (req, res) => {
  console.log(req.admin.id)
  const group = await groupService.closeGroup(
    req.params.groupId,
    req.admin.id
  );

  res.json({
    message: "Group closed successfully",
    group, 
  });
};
