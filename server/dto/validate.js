const { ValidationError } = require("../exceptions/ValidationError");

function validate(schema, data) {
  const { error, value } = schema.validate(data, {
    abortEarly: false,
    stripUnknown: true,
  });
  if (error) {
    const message = error.details.map((d) => d.message).join("; ");
    throw new ValidationError(message, error.details);
  }
  return value;
}

module.exports = { validate };
