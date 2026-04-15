const Joi = require("joi");
const { connectionSchema, trimRequiredField } = require("./connection.dto");
const { validate } = require("./validate");

const sendFileByUrlSchema = connectionSchema.keys({
  chatId: trimRequiredField().messages({
    "any.required": "chatId is required",
    "any.invalid": "chatId is required",
  }),
  urlFile: Joi.string()
    .trim()
    .min(1)
    .required()
    .messages({
      "string.min": "urlFile is required",
      "any.required": "urlFile is required",
    })
});

/**
 * @param {unknown} body
 * @returns {{
 *   idInstance: string,
 *   apiTokenInstance: string,
 *   chatId: string,
 *   urlFile: string
 * }}
 */
function parseSendFileByUrl(body) {
  return validate(sendFileByUrlSchema, body);
}

module.exports = { sendFileByUrlSchema, parseSendFileByUrl };
