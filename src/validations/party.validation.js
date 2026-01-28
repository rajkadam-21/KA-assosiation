const Joi = require("joi");

exports.createParty = {
  body: Joi.object({
    groupId: Joi.string().required(),
    name: Joi.string().required(),
    mobileNo: Joi.number().required(),
    email: Joi.string().email().optional(),
    address: Joi.string().optional(),
  }),
};
