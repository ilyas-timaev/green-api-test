const { parseConnection } = require("../dto/connection.dto");
const { parseSendMessage } = require("../dto/sendMessage.dto");
const { parseSendFileByUrl } = require("../dto/sendFileByUrl.dto");
const BaseResource = require("../common/BaseResource");
const greenApiService = require("../services/greenApi.service");

function fileNameFromUrl(urlString) {
  try {
    const u = new URL(urlString);
    const base = u.pathname.split("/").filter(Boolean).pop() || "file";
    return decodeURIComponent(base) || "file.bin";
  } catch {
    return "file.bin";
  }
}

async function getSettings(req, res, next) {
  try {
    const { idInstance, apiTokenInstance } = parseConnection(req.body);
    const { status, data } = await greenApiService.getSettings(
      idInstance,
      apiTokenInstance
    );
    res.json(new BaseResource({ status, data }).toJSON());
  } catch (e) {
    next(e);
  }
}

async function getStateInstance(req, res, next) {
  try {
    const { idInstance, apiTokenInstance } = parseConnection(req.body);
    const { status, data } = await greenApiService.getStateInstance(
      idInstance,
      apiTokenInstance
    );
    res.json(new BaseResource({ status, data }).toJSON());
  } catch (e) {
    next(e);
  }
}

async function sendMessage(req, res, next) {
  try {
    const { idInstance, apiTokenInstance, chatId, message } =
      parseSendMessage(req.body);
    const { status, data } = await greenApiService.sendMessage(
      idInstance,
      apiTokenInstance,
      { chatId, message }
    );
    res.json(new BaseResource({ status, data }).toJSON());
  } catch (e) {
    next(e);
  }
}

async function sendFileByUrl(req, res, next) {
  try {
    const { idInstance, apiTokenInstance, chatId, urlFile } =
      parseSendFileByUrl(req.body);
    const fileName = fileNameFromUrl(urlFile);
    const { status, data } = await greenApiService.sendFileByUrl(
      idInstance,
      apiTokenInstance,
      { chatId, urlFile, fileName }
    );
    res.json(new BaseResource({ status, data }).toJSON());
  } catch (e) {
    next(e);
  }
}

module.exports = {
  getSettings,
  getStateInstance,
  sendMessage,
  sendFileByUrl,
};
