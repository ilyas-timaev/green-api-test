const { AppError } = require("./AppError");

class ValidationError extends AppError {

  constructor(message, details = undefined) {
    super(message, 400, details);
    this.name = "ValidationError";
  }
}

module.exports = { ValidationError };
