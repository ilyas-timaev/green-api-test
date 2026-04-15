const Joi = require("joi");
const { validate } = require("./validate");

function trimRequiredField() {
  return Joi.alternatives()
    .try(Joi.string(), Joi.number())
    .required()
    .custom((v, helpers) => {
      const s = String(v).trim();
      if (!s) {
        return helpers.error("any.invalid");
      }
      return s;
    })
    .messages({
      "any.required": "{{#label}} is required",
      "any.invalid": "{{#label}} is required",
    });
}

const connectionSchema = Joi.object({
  idInstance: trimRequiredField(),
  apiTokenInstance: trimRequiredField(),
});

/**
 * @param {unknown} body
 * @returns {{ idInstance: string, apiTokenInstance: string }}
 */
function parseConnection(body) {
  return validate(connectionSchema, body);
}

module.exports = {
  connectionSchema,
  parseConnection,
  trimRequiredField,
};
