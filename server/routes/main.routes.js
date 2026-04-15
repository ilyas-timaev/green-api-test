const express = require("express");
const mainController = require("../controllers/main.controller");

const router = express.Router();

router.post("/get-settings", mainController.getSettings);
router.post("/get-state-instance", mainController.getStateInstance);
router.post("/send-message", mainController.sendMessage);
router.post("/send-file-by-url", mainController.sendFileByUrl);

module.exports = router;
