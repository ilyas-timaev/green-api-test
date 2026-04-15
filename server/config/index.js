module.exports = {
  port: Number(process.env.PORT) || 3000,
  greenApiBaseUrl:
    (process.env.GREEN_API_BASE_URL || "https://api.green-api.com").replace(
      /\/$/,
      ""
    ),
};
