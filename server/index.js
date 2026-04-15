const path = require("path");
const express = require("express");
const config = require("./config");
const mainRoutes = require("./routes/main.routes");
const { errorHandler } = require("./exceptions/errorHandler");

const app = express();

app.use(express.json({ limit: "128kb" }));

app.use("/api", mainRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

const publicDir = path.join(__dirname, "..", "public");
app.use(express.static(publicDir));

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Server listening on http://localhost:${config.port}`);
});
