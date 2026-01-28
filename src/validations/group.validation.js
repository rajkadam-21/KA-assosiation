const Joi = require("joi");

exports.createGroup = {
  body: Joi.object({
    groupHolder: Joi.string().required(),
    groupName: Joi.string().required(),
    amount: Joi.number().required(),
    partyLimit: Joi.number().required(),
    duration: Joi.number().required(),
  }),
};
