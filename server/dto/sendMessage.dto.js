const Joi = require("joi");
const { connectionSchema, trimRequiredField } = require("./connection.dto");
const { validate } = require("./validate");

const sendMessageSchema = connectionSchema.keys({
  chatId: trimRequiredField().messages({
    "any.required": "chatId is required (e.g. 79991234567@c.us)",
    "any.invalid": "chatId is required (e.g. 79991234567@c.us)",
  }),
  message: Joi.any()
    .required()
    .custom((v, helpers) => {
      if (v == null) {
        return helpers.error("any.invalid");
      }
      const s = String(v);
      if (!s.trim()) {
        return helpers.error("any.invalid");
      }
      return s;
    })
    .messages({
      "any.required": "message is required",
      "any.invalid": "message is required",
    }),
});

/**
 * @param {unknown} body
 * @returns {{ idInstance: string, apiTokenInstance: string, chatId: string, message: string }}
 */
function parseSendMessage(body) {
  return validate(sendMessageSchema, body);
}

module.exports = { sendMessageSchema, parseSendMessage };
